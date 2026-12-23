# TrueTube.Chat

**AI Video & News Fact Checker by Link**

[Check a public link](https://truetube.chat/en/?utm_source=github&utm_medium=referral&utm_campaign=connector) · [See example reports](https://truetube.chat/en/reports) · [Explore plans](https://truetube.chat/en/#plans) · [Português do Brasil](https://truetube.chat/pt/)

TrueTube.Chat summarizes public videos, posts and articles, checks individual claims and links to the evidence it finds. A report can leave a claim unresolved. A high score cannot certify the authenticity of a recording.

## Connect in Claude

1. Open the [connection guide](https://truetube.chat/en/claude) and choose **Add to Claude**, or add a custom connector named **TrueTube.Chat** with this server address.

   `https://truetube.chat/claude/mcp`

2. Select **Connect** and sign in to your TrueTube.Chat account. Check the requested access before you approve it. The connector uses the Model Context Protocol over Streamable HTTP.
3. Ask Claude how many free TrueTube.Chat checks you have left. To start a check, send a public link and specify the claim you want to examine.

> Check this public interview with TrueTube.Chat. Which claims have primary sources? Show what the evidence leaves uncertain.

The first three successful checks are free, once per person, with no card required. The allowance is shared across linked channels. If you need more checks, [open the subscription section](https://truetube.chat/en/#plans) and select **Pricing** to see available plans and local prices. Connect the same account in Claude to use its credits.

## Connect in Claude Code

Use the [Claude Code HTTP setup](https://code.claude.com/docs/en/mcp) in the project where you want the connector.

```sh
claude mcp add --transport http truetube https://truetube.chat/claude/mcp
```

Open `/mcp`, select TrueTube.Chat and complete sign-in when prompted. For a shared project configuration, merge the `truetube` entry in [examples/claude-code.mcp.json](examples/claude-code.mcp.json) into the project’s `.mcp.json` under `mcpServers`. Use one setup method per project and keep credentials out of configuration files.

**Compatibility.** This endpoint accepts OAuth redirects for Claude and Claude Code. Other clients, including Cursor, may be able to list the tools. Discovery alone gives them no access to accounts or checks. This project provides no independent sign-in flow, API key or token relay.

## Available tools

| Tool | Purpose | Starts a new check |
| --- | --- | --- |
| `get_truetube_balance` | Read the connected account’s available checks and credits. | No |
| `fact_check_link` | Submit one public link and receive a check ID. | Yes |
| `get_fact_check_result` | Read a report by ID. If pending, reuse the same ID. | No |
| `show_fact_check_card` | Display a completed report in the client. | No |

When checking a link, TrueTube.Chat receives the URL and the requested language. A translation request can include translated text. Keep private documents, personal links and signed URLs out of requests. See [privacy](https://truetube.chat/en/privacy), [terms](https://truetube.chat/en/terms) and [disconnect Claude](https://truetube.chat/oauth/disconnect/claude).

## Inspect the tool catalog

The discovery client uses Node.js 22 or later with no third-party dependencies. Connecting Claude does not require installing this client. To run the offline tests from the repository root, use

```sh
node --test test/discovery.test.mjs
```

Tests use local fixtures. To explicitly contact the public endpoint without logging in, use

```sh
node bin/discover.mjs --live
```

The live command sends `initialize`, `notifications/initialized` and `tools/list` over [Streamable HTTP](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports). It prints the endpoint, negotiated protocol version and tool names. It never submits a link, starts a check or requests account data. A sign-in challenge, unsupported protocol version or change to the expected catalog stops the command.

## Read a worked example

- [Did the gravitational wave reach Louisiana first?](https://truetube.chat/en/ligo-first-signal) Follow the podcast timestamps and compare the statement with observatory data.
- [How much did DART change the asteroid’s orbit?](https://truetube.chat/en/dart-asteroid-orbit) Compare the early announcement with later measurements.
- [How TrueScore works](https://truetube.chat/en/how-it-works#truescore) Review the weights, score limits and a numerical example.

## Usar em português

[Conecte o TrueTube.Chat ao Claude](https://truetube.chat/pt/claude) e envie um link público. As três primeiras verificações concluídas são gratuitas, sem cartão. Veja as [checagens públicas](https://truetube.chat/pt/checagens) ou abra a seção de [assinatura](https://truetube.chat/pt/#plans) para consultar os preços disponíveis.

## Contact

[About TrueTube.Chat](https://truetube.chat/en/about) · [Privacy](https://truetube.chat/en/privacy) · [Terms](https://truetube.chat/en/terms) · [Support](mailto:support@truetube.chat)

## Registry and license

[TrueTube.Chat in the official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers?search=truetube) · [Server description](server.json)

The registry identifier is `io.github.DmitrySchmelev/truetube.chat`. The [MIT license](LICENSE) covers the client, configuration and documentation in this repository. TrueTube.Chat runs the hosted service separately under its [terms](https://truetube.chat/en/terms). This package does not grant service credits or rights to the TrueTube.Chat brand.

Operated by A.G. High-Vision Property Limited.
