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

## What you can do

| Task | Tool |
| --- | --- |
| Check a link | `fact_check_link` |
| Read the findings and sources | `get_fact_check_result` |
| Display the check as a card | `show_fact_check_card` |
| Check remaining allowance | `get_truetube_balance` |

This page documents the hosted Claude connector. Other clients may use different sign-in flows. ChatGPT has [separate instructions](https://truetube.chat/en/chatgpt). Never paste tokens, access links or private conversations into public issues.

## Read a worked example

- [Did the gravitational wave reach Louisiana first?](https://truetube.chat/en/ligo-first-signal) Follow the podcast timestamps and compare the statement with observatory data.
- [How much did DART change the asteroid’s orbit?](https://truetube.chat/en/dart-asteroid-orbit) Compare the early announcement with later measurements.
- [How TrueScore works](https://truetube.chat/en/how-it-works#truescore) Review the weights, score limits and a numerical example.

## Usar em português

[Conecte o TrueTube.Chat ao Claude](https://truetube.chat/pt/claude) e envie um link público. As três primeiras verificações concluídas são gratuitas, sem cartão. Veja as [checagens públicas](https://truetube.chat/pt/checagens) ou abra a seção de [assinatura](https://truetube.chat/pt/#plans) para consultar os preços disponíveis.

## Contact

[About TrueTube.Chat](https://truetube.chat/en/about) · [Privacy](https://truetube.chat/en/privacy) · [Terms](https://truetube.chat/en/terms) · [Support](mailto:support@truetube.chat)

Operated by A.G. High-Vision Property Limited. This repository contains the public connection guide and server description only.
