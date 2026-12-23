import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {discover, endpoint, protocolVersion} from '../src/discover.mjs';

const config = path => JSON.parse(readFileSync(new URL('../' + path, import.meta.url), 'utf8'));
const names = ['fact_check_link', 'get_fact_check_result', 'show_fact_check_card', 'get_truetube_balance'];
const catalog = names.map(name => ({name, inputSchema: {type: 'object'}}));

test('registry, package and Claude Code describe the same public remote', () => {
  const registry = config('server.json');
  const pkg = config('package.json');
  assert.equal(registry.name, 'io.github.DmitrySchmelev/truetube.chat');
  assert.equal(registry.name, pkg.mcpName);
  assert.equal(registry.version, pkg.version);
  assert.equal(registry.title, 'TrueTube.Chat');
  assert.ok(registry.description.length > 0 && registry.description.length <= 100);
  assert.equal(registry.$schema, 'https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json');
  assert.equal(endpoint, 'https://truetube.chat/claude/mcp');
  assert.deepEqual(registry.remotes, [{type: 'streamable-http', url: endpoint}]);
  assert.equal(registry.packages, undefined);
  assert.deepEqual(config('examples/claude-code.mcp.json'), {
    mcpServers: {truetube: {type: 'http', url: endpoint}}
  });
});

function fixture({session = false, sse = false, tools = catalog, failed = false} = {}) {
  const calls = [];
  const fetch = async (target, options) => {
    assert.equal(target, endpoint);
    assert.equal(options.credentials, 'omit');
    assert.equal(options.redirect, 'error');
    assert.equal(options.method, 'POST');
    const request = JSON.parse(options.body);
    const headers = new Headers(options.headers);
    assert.equal(headers.has('authorization') || headers.has('cookie'), false);
    assert.equal(headers.get('accept'), 'application/json, text/event-stream');
    assert.equal(headers.get('content-type'), 'application/json');
    assert.equal(request.jsonrpc, '2.0');
    calls.push(request.method);
    if (failed) return new Response(null, {status: 401});
    if (request.method === 'initialize') {
      assert.equal(request.params.protocolVersion, protocolVersion);
      assert.equal(request.params.clientInfo.version, config('package.json').version);
      assert.equal(headers.has('Mcp-Session-Id'), false);
      return Response.json({jsonrpc: '2.0', id: 1, result: {
        protocolVersion, serverInfo: {name: 'truetube'}, capabilities: {tools: {}}
      }}, {headers: session ? {'Mcp-Session-Id': 'example-session'} : {}});
    }
    assert.equal(headers.get('MCP-Protocol-Version'), protocolVersion);
    assert.equal(headers.get('Mcp-Session-Id'), session ? 'example-session' : null);
    assert.deepEqual(request.params, {});
    if (request.method === 'notifications/initialized') {
      assert.equal(Object.hasOwn(request, 'id'), false);
      return new Response(null, {status: 202});
    }
    assert.equal(request.method, 'tools/list');
    const result = {jsonrpc: '2.0', id: 2, result: {tools}};
    if (!sse) return Response.json(result);
    const text = ': keepalive\r\n\r\ndata: ' + JSON.stringify(result) + '\r\n\r\n';
    const body = new ReadableStream({
      start(controller) {
        for (const piece of [text.slice(0, 17), text.slice(17, -1), text.slice(-1)]) {
          controller.enqueue(new TextEncoder().encode(piece));
        }
        controller.close();
      }
    });
    return new Response(body, {headers: {'Content-Type': 'text/event-stream; charset=utf-8'}});
  };
  return {fetch, calls};
}

for (const sse of [false, true]) {
  test(sse ? 'event stream with a session' : 'JSON discovery without a session', async () => {
    const stub = fixture({sse, session: sse});
    assert.deepEqual(await discover(stub.fetch), {endpoint, protocolVersion, tools: names});
    assert.deepEqual(stub.calls, ['initialize', 'notifications/initialized', 'tools/list']);
  });
}

test('a sign-in challenge stops discovery with no login or retries', async () => {
  const stub = fixture({failed: true});
  await assert.rejects(discover(stub.fetch), /401/);
  assert.deepEqual(stub.calls, ['initialize']);
});

test('an incomplete catalog cannot pass as a healthy connection', async () => {
  const stub = fixture({tools: catalog.slice(1)});
  await assert.rejects(discover(stub.fetch), /catalog/);
});
