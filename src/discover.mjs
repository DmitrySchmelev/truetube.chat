// Discovery only. No account, URL argument, credentials or tools/call request.
export const endpoint = 'https://truetube.chat/claude/mcp';
export const protocolVersion = '2025-11-25';
export const expectedTools = Object.freeze([
  'fact_check_link',
  'get_fact_check_result',
  'show_fact_check_card',
  'get_truetube_balance'
]);

const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const maxBytes = 512 * 1024;

function parse(text) {
  try {
    return JSON.parse(text);
  } catch {
    throw new Error('Invalid JSON in the discovery response.');
  }
}

// An HTTP response can contain one JSON message or a stream of SSE events.
// Ignore comments, progress events and unrelated IDs. Stop at our reply.
async function readReply(response, id) {
  const type = response.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
  if (!response.body || !['application/json', 'text/event-stream'].includes(type)) {
    throw new Error('Expected a JSON response or event stream.');
  }
  const decoder = new TextDecoder();
  let pending = '';
  let received = 0;
  for await (const chunk of response.body) {
    received += chunk.length;
    if (received > maxBytes) throw new Error('Discovery response is too large.');
    pending += decoder.decode(chunk, {stream: true});
    if (type !== 'text/event-stream') continue;
    const events = pending.replace(/\r\n/g, '\n').split('\n\n');
    pending = events.pop();
    for (const event of events) {
      const data = event.split('\n').filter(line => line.startsWith('data:'))
        .map(line => line.slice(5).trimStart()).join('\n');
      if (!data) continue;
      const message = parse(data);
      if (message?.id === id && !message.method) return message;
    }
  }
  if (type === 'text/event-stream') throw new Error('Missing discovery reply in event stream.');
  return parse(pending + decoder.decode());
}

/** Inspect the public Claude catalog. A local fetch stub can be passed for offline use. */
export async function discover(fetchImpl = globalThis.fetch) {
  const headers = {
    'Accept': 'application/json, text/event-stream',
    'Content-Type': 'application/json'
  };
  const signal = AbortSignal.timeout(15000);

  async function send(method, params, id) {
    const response = await fetchImpl(endpoint, {
      method: 'POST', headers: {...headers}, signal, credentials: 'omit', redirect: 'error',
      body: JSON.stringify({jsonrpc: '2.0', method, params, id})
    });
    if (!response.ok) throw new Error('MCP discovery returned HTTP ' + response.status + '.');
    if (id === undefined) {
      if (response.status !== 202) throw new Error('Initialization notification was not acknowledged.');
      return;
    }
    const message = await readReply(response, id);
    if (message?.jsonrpc !== '2.0' || message.id !== id || message.error || !object(message.result)) {
      throw new Error('Missing or invalid JSON-RPC result for ' + method + '.');
    }
    if (method === 'initialize') {
      const session = response.headers.get('Mcp-Session-Id');
      if (session !== null) {
        if (!/^[\x21-\x7e]{1,512}$/.test(session)) throw new Error('Invalid MCP session identifier.');
        headers['Mcp-Session-Id'] = session;
      }
    }
    return message.result;
  }

  const initialized = await send('initialize', {
    protocolVersion, capabilities: {}, clientInfo: {name: 'truetube.chat', version: '1.0.0'}
  }, 1);
  if (initialized.protocolVersion !== protocolVersion || initialized.serverInfo?.name !== 'truetube' ||
      !object(initialized.capabilities?.tools)) {
    throw new Error('Unexpected MCP server identity, capabilities or protocol version.');
  }
  headers['MCP-Protocol-Version'] = protocolVersion;
  await send('notifications/initialized', {});
  const {tools, nextCursor} = await send('tools/list', {}, 2);
  if (nextCursor || !Array.isArray(tools) || tools.length !== expectedTools.length ||
      expectedTools.some(name => !tools.some(t => t?.name === name && t.inputSchema?.type === 'object'))) {
    throw new Error('The Claude tool catalog differs from the expected four tools.');
  }
  // Return an allowlisted summary only, never raw server messages or session identifiers.
  return {endpoint, protocolVersion, tools: [...expectedTools]};
}
