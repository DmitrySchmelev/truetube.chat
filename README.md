# TrueTube.Chat

**AI Video & News Fact Checker by Link**

[https://truetube.chat/](https://truetube.chat/) · [See example reports](https://truetube.chat/en/reports) · [Explore plans](https://truetube.chat/en/#plans) · [Português do Brasil](https://truetube.chat/pt/)

TrueTube.Chat summarizes public videos, posts and articles, checks individual claims and links to the evidence it finds. A report can leave a claim unresolved. A high score cannot certify the authenticity of a recording.

## Supported links and platforms

- [YouTube videos and Shorts](https://truetube.chat/en/youtube-fact-checker), [TikTok videos](https://truetube.chat/en/tiktok-fact-checker) and [Instagram Reels](https://truetube.chat/en/instagram-reels-fact-checker)
- [Podcast videos and interviews](https://truetube.chat/en/podcast-fact-checker), including [speech without captions](https://truetube.chat/en/fact-check-video-without-subtitles) when clear audio is accessible
- [News articles and blogs](https://truetube.chat/en/news-fact-checker)
- Public posts on [X (Twitter)](https://truetube.chat/en/x-twitter-fact-checker), [Threads](https://truetube.chat/en/threads-fact-checker), [Facebook](https://truetube.chat/en/facebook-fact-checker) and [Telegram channels](https://truetube.chat/en/telegram-post-fact-checker)

Use the original public URL. Private, deleted, region-restricted or login-only material can be unavailable. A missing source leaves a claim open. [TrueScore](https://truetube.chat/en/how-it-works#truescore) weighs the evidence for the claims in the report. A central claim carries twice the weight of a supporting detail.

Use the hosted MCP connector in [Claude](https://claude.ai/directory/truetube) or [Claude Code](https://truetube.chat/en/fact-checking-mcp-server). For a check without MCP, open the [website](https://truetube.chat/) or use [Telegram](https://truetube.chat/en/telegram-fact-check-bot).

## Example prompts for Claude

**Check your allowance without spending credits**

> How many free checks and credits do I have left in TrueTube.Chat? Only check my balance.

**Verify a public video** · Starts a check and may use credits.

> Use TrueTube.Chat to check https://youtu.be/x7X9w_GIm1s and summarize the video. What inspired the name Python? Link to the original source for that claim and flag any missing evidence.

**Check a news article** · Starts a check and may use credits.

> Use TrueTube.Chat to check https://www.nasa.gov/news-release/nasa-confirms-dart-mission-impact-changed-asteroids-motion-in-space/ and explain which orbit NASA measured. Include the publication date and the uncertainty in the reported change.

**Follow up on a pending check**

> Retrieve my previous TrueTube.Chat result using the same check ID. Show the report and the sources behind the main claim. Do not start another check.

You can also read the [Python report](https://truetube.chat/en/python-name-and-history) and [DART report](https://truetube.chat/en/dart-asteroid-orbit) without starting a check.

## Connect in Claude

1. Open the [connection guide](https://truetube.chat/en/claude) and choose **Add to Claude**, or add a custom connector named **TrueTube.Chat** with this server address.

   `https://truetube.chat/claude/mcp`

2. Select **Connect** and sign in to your TrueTube.Chat account. Check the requested access before you approve it. The connector uses the Model Context Protocol over Streamable HTTP.
3. Ask Claude how many free TrueTube.Chat checks you have left. To start a check, send a public link and specify the claim you want to examine.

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
- [Can you hear the word “a” in Armstrong’s first words on the Moon?](https://truetube.chat/en/apollo-11-first-words) Compare the NASA notes with an acoustic study.
- [How TrueScore works](https://truetube.chat/en/how-it-works#truescore) Review the weights, score limits and a numerical example.

## Usar em português

[Guia do servidor MCP](https://truetube.chat/pt/servidor-mcp-checagem) · [Vídeos sem legendas](https://truetube.chat/pt/checar-video-sem-legendas) · [Exemplo da Apollo 11](https://truetube.chat/pt/primeiras-palavras-apollo-11)

[Conecte o TrueTube.Chat ao Claude](https://truetube.chat/pt/claude) e envie um link público. As três primeiras verificações concluídas são gratuitas, sem cartão. Veja as [checagens públicas](https://truetube.chat/pt/checagens) ou abra a seção de [assinatura](https://truetube.chat/pt/#plans) para consultar os preços disponíveis.

## Contact

[About TrueTube.Chat](https://truetube.chat/en/about) · [Privacy](https://truetube.chat/en/privacy) · [Terms](https://truetube.chat/en/terms) · [Support](mailto:support@truetube.chat)

## Registry and license

[Verified server on Glama](https://glama.ai/mcp/servers/DmitrySchmelev/truetube.chat) · [TrueTube.Chat in the official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers?search=truetube) · [Server description](server.json) · [Glama connector](https://glama.ai/mcp/connectors/io.github.DmitrySchmelev/truetube.chat)

The registry identifier is `io.github.DmitrySchmelev/truetube.chat`. The [MIT license](LICENSE) covers the client, configuration and documentation in this repository. TrueTube.Chat runs the hosted service separately under its [terms](https://truetube.chat/en/terms). This package does not grant service credits or rights to the TrueTube.Chat brand.

Operated by A.G. High-Vision Property Limited.
