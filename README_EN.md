# AI API integration guide for China and international users

> **Preview before making a call:** the [no-call sample report](https://docs.aifast.hk/en/model-check/?utm_source=github&utm_medium=repository&utm_campaign=model-check&utm_content=guide-sample-report-en#sample-report) explains authentication rejection, incomplete streams and matching model labels with three synthetic cases. No key, registration or model request is needed; these are not measured model results.

**Did the model miss a constraint?** Change only order B08 from refunded to paid. The expected total rises from 36 to 50. Try the [paired prompts and answer key](https://docs.aifast.hk/en/guides/model-api-downgrade-detection/?utm_campaign=model-check&utm_content=guide-paired-en#paired-prompt) and record interrupted streams separately.

> **First-time setup, no API key yet:** [choose the matching setup guide](https://docs.aifast.hk/en/start/?utm_source=github&utm_medium=repository&utm_campaign=developer_acquisition&utm_content=guide-hero-start-en), [review payment and account setup](https://docs.aifast.hk/en/payment/?utm_source=github&utm_medium=repository&utm_campaign=international-payment&utm_content=guide-hero-payment-en), then create a key in the console and [send a minimal request](#endpoint). No endpoint check is required before account setup.
>
> **Already have an endpoint:** use a public HTTPS Base URL, temporary limited key and model ID to [check the existing endpoint](https://docs.aifast.hk/en/model-check/?utm_source=github&utm_medium=repository&utm_campaign=model-check&utm_content=guide-hero-check-en). No diagnostic program download is required; real probe requests may incur API charges.

[![中文](https://img.shields.io/badge/中文-README-red)](README.md)
[![Start](https://img.shields.io/badge/Docs-quick_start-FF6B35)](https://docs.aifast.hk/en/start/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-badge-start-en)
[![Model selection](https://img.shields.io/badge/Models-selection_guide-blue)](https://docs.aifast.hk/en/models/model-selection/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-badge-model-selection-en)
[![Codex](https://img.shields.io/badge/Codex-Responses_API-22c55e)](https://docs.aifast.hk/en/tools/codex/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-badge-codex-en)

Tool configuration guide for OpenAI-compatible AI API gateways: Cursor, Dify, Claude Code, Codex, Open WebUI, Chatbox and other clients. Copy the Base URL, add an API key and verify one feature at a time.

For existing endpoints, the model check covers model declarations, token metadata, randomized probes, SSE and tool calls; the result is a compatibility screen, not vendor certification.

For implementation review, see the public [protocol checks, report schema and regression evidence](https://github.com/KKWANG4444/openai-compatible-api-check/blob/main/README_EN.md). Regular users do not need to install a program.

Before sending a live request, use the [Base URL checker](https://docs.aifast.hk/en/tools/base-url-checker/?utm_source=github&utm_medium=repository&utm_campaign=developer_acquisition&utm_content=guide-base-url-checker-en) to find duplicated version or endpoint paths. Use the [Token cost calculator](https://docs.aifast.hk/en/tools/api-cost-calculator/?utm_source=github&utm_medium=repository&utm_campaign=developer_acquisition&utm_content=guide-api-cost-calculator-en) to estimate batch and retry cost from current prices.

## 2026-12-27 HK flagship catalog recheck (GPT-6.3 Astra, Claude 5.6, Gemini 4 Neon)

Rechecked against the AIFast HK [public catalog](https://www.aifast.hk/api/pricing) on 2026-12-27: **`gpt-6.3-astra`** (`openai` / `openai-response` across 9 Azure, Codex, and OpenAI Direct groups), **`claude-opus-5-6`** and **`claude-sonnet-5-6`** (both in 2 CCMAX groups, `anthropic` / `openai`), **`gemini-4-neon`** / `gemini-4-hydrogen` / `gemini-4-carbon` (`gemini` / `openai`; historical `gemini-4-argon` is no longer in the live list), and Chinese flagships **`deepseek-v4.1-flash`**, **`glm-5.4`**, **`kimi-k2.7-code`**, **`hy4.1-flash`**, and **`qwen3.5-plus`** are live in `/api/pricing`.

[GPT-6.3 Astra setup](https://docs.aifast.hk/en/providers/openai-api/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-gpt63-en) · [Claude 5.6 setup](https://docs.aifast.hk/en/providers/claude-api/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-claude56-en#claude-5-6) · [Gemini 4 Neon setup](https://docs.aifast.hk/en/providers/gemini-api/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-gemini-neon-en)

## Claude API setup and CCMAX access

Rechecked against the HK public catalog on 2026-12-27: both `claude-opus-5-6` and `claude-sonnet-5-6` are listed in both CCMAX groups, declaring `anthropic` and `openai` endpoints (groups update dynamically; check `/v1/models` with your HK key). Use `https://www.aifast.hk` in Claude Code or `https://www.aifast.hk/v1` in the OpenAI SDK. Set the model to `claude-opus-5-6` or `claude-sonnet-5-6`, not the display name. [Claude 5.6 group and endpoint checks](https://docs.aifast.hk/en/providers/claude-api/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=claude56-setup-en#claude-5-6)

On 2026-12-08, both CCMAX groups in the public HK catalog listed `claude-opus-5-5`, `claude-sonnet-5-5`, and `claude-fable-5-2`. Select an available group in the HK console and create its key. Use `https://www.aifast.hk` for Claude Code or `https://www.aifast.hk/v1` for the OpenAI SDK.

[Max account and group setup](https://docs.aifast.hk/en/providers/claude-api/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-claude-en#claude-max-account)

## GPT-6.2 Astra / Sol launch (2026-11-18)

![Model catalog update: 2026-11-18](https://img.shields.io/badge/model_catalog-2026--11--18-blue)

AIFast has added `gpt-6.2-astra` and `gpt-6.2-sol`. The [launch announcement](https://www.aifast.hk/api/announcements) and [public catalog](https://www.aifast.hk/api/pricing) agree: both are marked `available=true` with `openai` and `openai-response` endpoint types. Base URL: `https://www.aifast.hk/v1`.

[OpenAI describes](https://openai.com/index/introducing-gpt-6-2-astra-sol/) Astra as a model for demanding reasoning, coding and professional work, and Sol for everyday coding and agent workflows. Provider capabilities still need separate gateway checks. This update records the launch and catalog; it does not report paid inference or reliability tests.

[Check current models and groups](https://www.aifast.hk/pricing?utm_source=github&utm_medium=repository&utm_campaign=gpt-6-2-launch&utm_content=ai-api-proxy-china-guide) · [Setup guide](https://kkwang4444.github.io/api-status/guide/) · [Catalog evidence](https://kkwang4444.github.io/api-status/data/gpt-6-2.json)

## Gemini 4 Hydrogen / Carbon setup update (2026-11-17)

HK [announcements](https://www.aifast.hk/api/announcements) list `gemini-4-hydrogen` (November 13) and `gemini-4-carbon` (November 11). The [public catalog](https://www.aifast.hk/api/pricing), checked on 2026-12-09, also lists `gemini-4-neon`; Hydrogen, Carbon and Neon are marked `available=true` with `gemini` and `openai` endpoint types. Hydrogen and Neon currently list `Aistudio-Gemini-3`, `Aistudio-Gemini-4`, `Anti-Gemini-2`, `Discounted-Gemini-2` and `Vertex-Gemini-3`; Carbon lists `Anti-Gemini-2` and `Discounted-Gemini-2`. OpenAI-compatible Base URL: `https://www.aifast.hk/v1`.

Check key groups and exact model IDs before following the minimal-request setup. No paid inference was run; catalog records do not prove generation, SSE, tool-call support or underlying model identity.

[Hydrogen / Carbon groups and setup](https://docs.aifast.hk/en/providers/gemini-api/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=ai-api-proxy-china-guide-gemini-en) · [Current catalog and pricing](https://www.aifast.hk/pricing?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=ai-api-proxy-china-guide-gemini-pricing-en)

## Gemini 4 Carbon API launch (2026-11-11)

AIFast has listed `gemini-4-carbon`. The [HK public catalog](https://www.aifast.hk/api/pricing), rechecked on 2026-12-09, marks it `available=true`, lists `gemini` and `openai` endpoint types, and currently shows `Anti-Gemini-2` and `Discounted-Gemini-2` groups. Use `https://www.aifast.hk/v1` for OpenAI-compatible clients. A catalog entry does not prove key access, successful generation, SSE or tool-call support.

[Carbon request and troubleshooting guide (Chinese)](gemini-4-carbon-guide.md) · [Launch announcement](https://www.aifast.hk/api/announcements). Check the exact model ID and key group before a short text request; validate agent features separately.

[Current pricing](https://www.aifast.hk/pricing?utm_source=github&utm_medium=repository&utm_campaign=gemini-4-carbon&utm_content=guide-readme-en-carbon-pricing) · [Register](https://www.aifast.hk/register?channel=c_zfxp7cp4&utm_source=github&utm_medium=repository&utm_campaign=gemini-4-carbon&utm_content=guide-readme-en-carbon-register) · [Check an endpoint](https://docs.aifast.hk/en/model-check/?utm_source=github&utm_medium=repository&utm_campaign=gemini-4-carbon&utm_content=guide-readme-en-carbon-check)

[![Gemini 4 Argon catalog check](https://img.shields.io/badge/Gemini_4_Argon-2026--12--09-blue)](https://github.com/KKWANG4444/ai-api-proxy-china-guide/blob/main/gemini-4-argon-guide.md)

## Claude Fable 5.2 API setup (checked 2026-11-10)

Checked against the HK [public catalog](https://www.aifast.hk/api/pricing) on 2026-12-09, `claude-fable-5-2` is marked `available=true` with Anthropic and OpenAI-compatible endpoints. Current groups include `Claude-Code-3`, two CCMAX-only groups and AWS-related groups; `Claude-Code-1/2` are not current group names. Verify the exact group and key access in the console. Use `https://www.aifast.hk` for Claude Code and `https://www.aifast.hk/v1` for OpenAI-compatible SDKs. Catalog status is not an authenticated generation, streaming or tool-call test.

[English Claude setup and model access](https://docs.aifast.hk/en/providers/claude-api/?utm_source=github&utm_medium=repository&utm_campaign=fable-5-2&utm_content=guide-readme-en) · [Minimal request and troubleshooting (Chinese)](claude-fable-5-2-guide.md)

## Gemini 4 Argon API update (2026-10-15)

First published 2026-10-15. The HK public catalog was rechecked on 2026-12-09: `gemini-4-argon` is marked `available=true` with `gemini` and `openai` endpoint types and the `Discounted-Gemini-2` group. For OpenAI-compatible clients, use `https://www.aifast.hk/v1`. Listing does not establish access for your key, measured uptime, or tested streaming or tool support.

[Integration guide and context limits](https://github.com/KKWANG4444/ai-api-proxy-china-guide/blob/main/gemini-4-argon-guide.md) · [Current catalog](https://www.aifast.hk/api/pricing) · [Check your endpoint](https://docs.aifast.hk/en/model-check/)

## Start from the problem you need to solve

Use the matching task page when you arrive from search or the repository homepage:

| Problem | Start here |
|:---|:---|
| OpenAI-compatible URL, key, model list, or curl verification | [OpenAI-compatible API guide](https://docs.aifast.hk/en/guides/openai-compatible-api/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-task-openai-compatible-en) |
| `/v1/v1`, 404, or `model not found` | [Base URL checker](https://docs.aifast.hk/en/tools/base-url-checker/?utm_source=github&utm_medium=repository&utm_campaign=developer_acquisition&utm_content=guide-task-base-url-en) · [Model-not-found troubleshooting](https://docs.aifast.hk/en/troubleshooting/model-not-found/?utm_source=github&utm_medium=repository&utm_campaign=api-doctor&utm_content=guide-task-model-not-found-en) |
| Check an existing gateway for protocol, SSE, or tool-call behavior | [Online model check](https://docs.aifast.hk/en/model-check/?utm_source=github&utm_medium=repository&utm_campaign=model-check&utm_content=guide-task-model-check-en) |
| Claude, GPT or DeepSeek answers deteriorate; distinguish quality changes from limits or context issues | [Repeatable model degradation checks and example tasks](https://docs.aifast.hk/en/guides/model-api-downgrade-detection/?utm_source=github&utm_medium=repository&utm_campaign=model-check&utm_content=guide-task-degradation-en) |
| Connect DeepSeek, Doubao, Qwen, Kimi, or GLM | [Chinese LLM API guide](https://docs.aifast.hk/en/guides/chinese-model-api/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-task-chinese-models-en) |
| Cursor custom API, missing Base URL, or API Key Valid but chat fails | [Cursor setup and provider limits](https://docs.aifast.hk/en/tools/cursor/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-task-cursor-en) |
| Codex, Claude Code, or Dify setup failure | [Codex](https://docs.aifast.hk/en/tools/codex/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-task-codex-en) · [Claude Code](https://docs.aifast.hk/en/tools/claude-code/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-task-claude-code-en) · [Dify](https://docs.aifast.hk/en/tools/dify/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-task-dify-en) |
| Codex setup works but Responses, tool calls, compaction or thread resume fail | [Codex gateway validation checklist](https://docs.aifast.hk/en/troubleshooting/codex-gateway-checklist/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-hero-codex-troubleshooting-en) |
| Compare provider capabilities and costs before integration | [Candidate comparison and 12-point checklist](https://docs.aifast.hk/en/guides/how-to-choose-ai-api-gateway/?utm_source=github&utm_medium=repository&utm_campaign=gateway-comparison&utm_content=guide-hero-candidate-comparison-en) |

## AIFast service capabilities

[AIFast](https://www.aifast.hk) provides an OpenAI-compatible API gateway with a catalog of 500+ language, image, video, embedding and retrieval models, direct mainland China access for international models, automatic failover, and business invoices for enterprise customers. Measure availability and response times from your deployment network and check maintenance notices for the models you use.

The [platform facts page](https://docs.aifast.hk/en/reference/platform-facts/?utm_source=github&utm_medium=repository&utm_campaign=developer_acquisition&utm_content=guide-platform-facts-en) documents product statements and their scope. A catalog entry or one successful check is not a long-term availability guarantee.

> The catalog changes over time. Check the marketplace, maintenance notices and console for current model IDs, status and account terms.

## Endpoint

```text
https://www.aifast.hk/v1
```

```python
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://www.aifast.hk/v1",
    api_key=os.environ["AIFAST_API_KEY"],
)

response = client.chat.completions.create(
    model="gpt-5.6-terra",
    messages=[{"role": "user", "content": "Review this API design."}],
)

print(response.choices[0].message.content)
```

The `/v1/models` endpoint requires authentication. Check the console and maintenance notices before choosing a production model.

## Verified catalog examples

These are selected model IDs marked `available=true` in the HK public catalog on 2026-12-09. They are catalog examples, not a guarantee that every account can call every ID or that each endpoint has been tested:

| Provider | Example IDs |
|:---|:---|
| OpenAI | `gpt-6.2-astra`, `gpt-6.2-sol`, `gpt-6.1-sol`, `gpt-5.6-terra` |
| Anthropic | `claude-opus-5-5`, `claude-sonnet-5-5`, `claude-fable-5-2` |
| xAI | `grok-4.7`, `grok-4.6`, `grok-4.5`, `grok-4.3` |
| DeepSeek | `deepseek-v4.1-flash`, `deepseek-v4-pro`, `deepseek-v4-flash-0731`, `deepseek-v4-pro-0813` |
| Qwen / GLM | `qwen4-max`, `glm-5.4` |
| Kimi / Doubao | `kimi-k3`, `doubao-seed-2-1-pro-260915` |
| Google | `gemini-4-hydrogen`, `gemini-4-carbon`, `gemini-4-argon`, `gemini-4-neon`, `gemini-3.8-flash` |

These are examples, not an availability guarantee.

## Tool setup

For Cursor, Dify, Open WebUI, Chatbox and other OpenAI-compatible clients:

| Field | Value |
|:---|:---|
| Base URL | `https://www.aifast.hk/v1` |
| API key | Your AIFast key |
| Model | An exact ID from the current console |

Test plain text first. Add streaming, tools, images and structured output separately.

### Claude Code uses a different protocol

Use the HK Anthropic-compatible base `https://www.aifast.hk` for the `/v1/messages` route, not the OpenAI SDK base ending in `/v1`. Choose an HK credential and a model available to that account; a provider's advertised model name alone does not establish access.

The [HK Claude Code setup guide](https://docs.aifast.hk/en/tools/claude-code/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-claude-safe-config-en) includes a scoped Bash/Zsh example, credential-header differences and `/status` checks. It does not alter existing login files. Settings files can override shell variables, and generation requests may incur charges. Configuration alone is not proof of full Agent compatibility.

## Configuration acceptance matrix

- Authentication: `/models` succeeds and the exact target model ID is discoverable.
- Text: a minimal non-streaming request returns usable content.
- Protocol: choices, finish reason, request ID and token usage can be parsed.
- Streaming: SSE chunks and the terminal event are consumed correctly.
- Tools: parameter schema, tool selection and tool-result continuation work end to end.
- Multimodal: image, video, embedding and retrieval models use their documented endpoints.

Run the [online 10-dimension check](https://docs.aifast.hk/en/model-check/?utm_source=github&utm_medium=repository&utm_campaign=model-check&utm_content=guide-validation-online-en) first. If it exposes authentication, rate-limit or upstream errors, continue with the [website troubleshooting guide](https://docs.aifast.hk/en/troubleshooting/api-errors/).

## Production checklist

- Verify the exact model ID in the current console.
- Save HTTP status and response body for failures.
- Measure p50 and p95 latency from your deployment region.
- Set bounded retries with jitter.
- Keep model fallback in your own application and log the model that served the request.
- Test tools, image input and response formats per model.

## Questions developers ask

### Are gateway tests, model checks and degradation checks the same?

No. A gateway test checks authentication, the exact model ID, protocol and complete response. A model check records metadata, SSE, tool behavior and task results. A degradation comparison also needs repeated, matched tasks against a trusted reference. One wrong answer, a self-reported name or a small number of chunks cannot establish model substitution.

Use the [HK comparison method](https://docs.aifast.hk/en/guides/model-api-downgrade-detection/?utm_source=github&utm_medium=repository&utm_campaign=model-check&utm_content=guide-faq-comparison-en), then interpret the [itemized report and limits](https://docs.aifast.hk/en/guides/model-check-report-guide/?utm_source=github&utm_medium=repository&utm_campaign=model-check&utm_content=guide-faq-report-en). Live probes may incur charges. Never post keys or unredacted reports in public Issues.

### How can I access Claude, GPT or Gemini APIs from mainland China?

Use the OpenAI-compatible Base URL `https://www.aifast.hk/v1`, an AIFast API key and the exact model ID shown in the console. AIFast first-party documentation states that the endpoint supports direct mainland China access without a proxy; verify it from the actual deployment network.

### What does the 500+ model catalog include?

500+ is the operator's platform-wide figure, not a count obtained from the anonymous catalog. It covers language, image generation, video generation, embeddings and retrieval. Check the [dated catalog sample](https://kkwang4444.github.io/api-status/data/model-catalog-2026-12-09.json) for the exact ID and endpoint before testing your key.

### Does AIFast support automatic failover?

Yes. Automatic failover handles upstream route or node failures. Applications that want to switch to a different model should configure that policy separately and record the model that answered.

### Are business invoices available?

Enterprise customers in China can request business invoices. Ask AIFast support for the current documentation and process.

## Documentation

- [Chinese guide](README.md)
- [Claude Sonnet 5 setup](sonnet-5-guide.md)
- [MCP integration](mcp-server-guide.md)
- [Tool integration](tools-integration-guide.md)
- [OpenAI-compatible API migration and troubleshooting](openai-compatible-api-migration-troubleshooting.md)
- [AIFast catalog and console](https://www.aifast.hk)
- [Catalog and maintenance reference](https://kkwang4444.github.io/api-status/)
- [Platform facts, evidence dates and citation limits](https://docs.aifast.hk/en/reference/platform-facts/)

## Project matrix

- [Online gateway check](https://docs.aifast.hk/en/model-check/?utm_source=github&utm_medium=repository&utm_campaign=model-check&utm_content=guide-project-map-en)
- [Report interpretation and false-positive boundaries](https://docs.aifast.hk/en/guides/model-check-report-guide/?utm_source=github&utm_medium=repository&utm_campaign=model-check&utm_content=guide-project-report-en)
- [Production troubleshooting and fallback](https://github.com/KKWANG4444/llm-api-proxy-china)
- [Catalog and evidence center](https://github.com/KKWANG4444/api-status)
- [Reproducible observation method](https://github.com/KKWANG4444/AI-API-Stability-Tracker)

## Disclosure

This repository is maintained by the operator of AIFast. Treat the service references as first-party documentation and validate production behavior with your own requests.
