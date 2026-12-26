# 国内 AI API 中转站接入指南：OpenAI、Claude、Gemini 与 Codex

> **当前规范入口（2026-12-09）：** 官方网站和 OpenAI-compatible Base URL 统一使用 https://www.aifast.hk 与 https://www.aifast.hk/v1；旧域名不作为当前文档、Canonical 或推广入口。

[![English](https://img.shields.io/badge/English-README_EN-blue)](README_EN.md)
[![Gitee](https://img.shields.io/badge/Gitee-镜像-red)](https://gitee.com/kkwwww4444/ai-api-proxy-china-guide)

> **先看结果，再决定是否调用：** [免调用报告示例](https://docs.aifast.hk/model-check/?utm_source=github&utm_medium=repository&utm_campaign=model-check&utm_content=guide-sample-report#sample-report)用三个人工构造案例解释认证失败、流式中断和模型标签一致能证明什么。无需 Key 或注册，不发送模型请求；示例不是任何模型的实测成绩。

**怎么测试模型是否降智？** 只把订单 B08 从“已退款”改为“已付款”，正确总额就应从 36 变为 50。用这组 [AI 降智测试提示词和标准答案](https://docs.aifast.hk/guides/model-api-downgrade-detection/?utm_campaign=model-check&utm_content=guide-paired#paired-prompt)检查模型有没有漏看条件，断流另记。

> **首次接入、还没有 Key：** 先[选择工具配置](https://docs.aifast.hk/start/?utm_source=github&utm_medium=repository&utm_campaign=developer_acquisition&utm_content=guide-hero-start)，确认适用后[注册并在控制台创建 Key](https://www.aifast.hk/register?channel=c_zfxp7cp4&utm_source=github&utm_medium=repository&utm_campaign=developer_acquisition&utm_content=guide-hero-register)，再[发送最小请求](#先跑通最小请求)。无需先做接口检测。
>
> **已有接口、需要排错：** 准备公开 HTTPS Base URL、临时限额 Key 和模型 ID，直接[检测现有接口](https://docs.aifast.hk/model-check/?utm_source=github&utm_medium=repository&utm_campaign=model-check&utm_content=guide-hero-check)。网页检测无需下载程序；真实探测可能产生调用费用。

这是一份面向国内开发者的 AI API 中转站接入指南，覆盖 OpenAI API 中转、Claude API 中转、Gemini API 中转，以及 Cursor、Dify、Claude Code、Codex 等工具的 OpenAI-compatible 配置。内容重点是可复制的接入步骤、模型质量检测和生产排错，不用过时的固定延迟或一次测试结果代替真实验收。

AI快站提供 500+ 语言、生图、视频、向量和检索模型，国外模型支持国内直连，并提供自动故障切换和企业发票。模型 ID、维护状态和价格仍以当前控制台、公告及真实请求为准。

<p align="center"><img src="assets/social-preview.png" width="100%" alt="国内大模型 API 接入指南：OpenAI SDK、Cursor、Claude Code、Codex 与 Dify"></p>

## 2026-12-27 HK 最新旗舰模型目录复核（GPT-6.3 Astra / Claude 5.6 / Gemini 4 Neon / 国产旗舰）

2026-12-27 复核 AI快站 HK [公开目录](https://www.aifast.hk/api/pricing)：最新旗舰 **`gpt-6.3-astra`**（`openai`/`openai-response`，覆盖 Azure、Codex、OpenAI 官方直连等 9 个分组）、**`claude-opus-5-6`** 与 **`claude-sonnet-5-6`**（均在 2 个 CCMAX 分组，`anthropic`/`openai`）、**`gemini-4-neon`** / `gemini-4-hydrogen` / `gemini-4-carbon`（`gemini`/`openai`，含 `Anti-Gemini-2`；历史快照中的 `gemini-4-argon` 当前不在实时列表内），以及国产最新 **`deepseek-v4.1-flash`**、**`glm-5.4`**、**`kimi-k2.7-code`**、**`hy4.1-flash`**、**`qwen3.5-plus`** 均在实时目录中。

[GPT-6.3 Astra 接入教程](https://docs.aifast.hk/providers/openai-api/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-gpt63-zh) · [Claude 5.6 接入与满血验证](https://docs.aifast.hk/providers/claude-api/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-claude56-zh#claude-5-6) · [Gemini 4 Neon 接入教程](https://docs.aifast.hk/providers/gemini-api/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-gemini-neon-zh) · [注册并创建限额测试 Key](https://www.aifast.hk/register?channel=c_zfxp7cp4&utm_source=github&utm_medium=repository&utm_campaign=developer_acquisition&utm_content=guide-flagship-register-zh)

## Claude API 国内接入：满血、不降智与 Max 账号调用

2026-12-27 复核 HK 公开目录：`claude-opus-5-6` 与 `claude-sonnet-5-6` 均列在两个 CCMAX 分组，均声明 `anthropic` 与 `openai` 端点（分组随平台动态调整，调用前请用同一把 Key 查 `/v1/models`）。Claude Code 填 `https://www.aifast.hk`（不要拼 `/v1`），OpenAI SDK 填 `https://www.aifast.hk/v1`。只切换精确模型 ID `claude-opus-5-6` 或 `claude-sonnet-5-6`，不要把界面名称当作调用 ID。 [Claude 5.6 分组与接口核对](https://docs.aifast.hk/providers/claude-api/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=claude56-setup-zh#claude-5-6) · [Claude API 不降智验收](https://docs.aifast.hk/providers/claude-api/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=claude56-quality-zh#claude-no-degradation)

HK 公开目录在 2026-12-08 列有两个 CCMAX 分组，均包含 `claude-opus-5-5`、`claude-sonnet-5-5` 和 `claude-fable-5-2`。在 HK 控制台选可用分组并创建 Key，再按客户端选择地址：Claude Code 使用 `https://www.aifast.hk`，OpenAI SDK 使用 `https://www.aifast.hk/v1`。

[Max 账号调用与分组配置](https://docs.aifast.hk/providers/claude-api/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-claude-zh#claude-max-account)

## GPT-6.2 Astra / Sol 已上架（2026-11-18）

![Model catalog update: 2026-11-18](https://img.shields.io/badge/model_catalog-2026--11--18-blue)

AI快站已上架 `gpt-6.2-astra`、`gpt-6.2-sol`。[上架公告](https://www.aifast.hk/api/announcements)与[公开目录](https://www.aifast.hk/api/pricing)均已核对：两款模型标记 `available=true`，列出 `openai`、`openai-response` 端点类型。Base URL：`https://www.aifast.hk/v1`。

[OpenAI 发布说明](https://openai.com/index/introducing-gpt-6-2-astra-sol/)将 Astra 定位于复杂推理、编码与专业工作，Sol 面向日常编码和智能体任务。厂商能力与网关接入需分开验收；本次记录上架与目录信息，未执行付费推理或稳定性测试。

[查看当前模型与分组](https://www.aifast.hk/pricing?utm_source=github&utm_medium=repository&utm_campaign=gpt-6-2-launch&utm_content=ai-api-proxy-china-guide) · [接入步骤](https://kkwang4444.github.io/api-status/guide/) · [目录证据](https://kkwang4444.github.io/api-status/data/gpt-6-2.json)

## Gemini 4 Hydrogen / Carbon 接入更新（2026-11-17）

HK [上架公告](https://www.aifast.hk/api/announcements)已发布 `gemini-4-hydrogen`（11 月 13 日）和 `gemini-4-carbon`（11 月 11 日）。2026-12-09 [公开目录](https://www.aifast.hk/api/pricing)还列出 `gemini-4-neon`；Hydrogen、Carbon、Neon 均标记 `available=true` 并声明 `gemini`、`openai` 端点。Hydrogen 和 Neon 当前分组为 `Aistudio-Gemini-3`、`Aistudio-Gemini-4`、`Anti-Gemini-2`、`Discounted-Gemini-2`、`Vertex-Gemini-3`；Carbon 当前分组为 `Anti-Gemini-2`、`Discounted-Gemini-2`。OpenAI-compatible Base URL 保持 `https://www.aifast.hk/v1`。

先核对 Key 分组与精确模型 ID，再按接入教程完成最小请求。 本次没有执行付费推理，目录记录不证明生成、SSE、工具调用或模型身份。

[Hydrogen / Carbon 分组与接入教程](https://docs.aifast.hk/providers/gemini-api/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=ai-api-proxy-china-guide-gemini) · [当前模型与价格](https://www.aifast.hk/pricing?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=ai-api-proxy-china-guide-gemini-pricing)

## Gemini 4 Carbon API 上架（2026-11-11）

AI快站已上架 `gemini-4-carbon`。HK [公开目录](https://www.aifast.hk/api/pricing)在 2026-12-09 复核时标记 `available=true`，接口类型为 `gemini`、`openai`，当前分组为 `Anti-Gemini-2`、`Discounted-Gemini-2`。OpenAI-compatible Base URL 使用 `https://www.aifast.hk/v1`。目录记录不等于你的 Key 已获权限，也不是生成、SSE 或工具调用实测。

[Carbon 最小请求与分组排错](gemini-4-carbon-guide.md) · [上架公告](https://www.aifast.hk/api/announcements)。先核对精确模型 ID 和 Key 分组，再用短文本请求检查；不要直接把 Agent 或长任务配置搬到新模型。

[当前价格](https://www.aifast.hk/pricing?utm_source=github&utm_medium=repository&utm_campaign=gemini-4-carbon&utm_content=guide-readme-carbon-pricing) · [注册并创建 Key](https://www.aifast.hk/register?channel=c_zfxp7cp4&utm_source=github&utm_medium=repository&utm_campaign=gemini-4-carbon&utm_content=guide-readme-carbon-register) · [检测现有接口](https://docs.aifast.hk/model-check/?utm_source=github&utm_medium=repository&utm_campaign=gemini-4-carbon&utm_content=guide-readme-carbon-check)

[![Gemini 4 Argon catalog check](https://img.shields.io/badge/Gemini_4_Argon-2026--12--09-blue)](https://github.com/KKWANG4444/ai-api-proxy-china-guide/blob/main/gemini-4-argon-guide.md)

## Claude Fable 5.2 API 国内接入（2026-11-10）

2026-12-09 核对 HK [公开目录](https://www.aifast.hk/api/pricing)：`claude-fable-5-2` 标记 `available=true`，声明 Anthropic Messages 与 OpenAI 兼容端点。当前目录包含 `Claude-Code-3`、两个 CCMAX 专属组及 AWS 相关组；旧 `Claude-Code-1/2` 不再作为当前分组。组名和 Key 权限以控制台当前显示为准。Claude Code 使用 `https://www.aifast.hk`，OpenAI SDK 使用 `https://www.aifast.hk/v1`。目录记录不代表已完成生成、SSE 或工具调用实测。

[模型 ID、完整最小请求与分组排错](claude-fable-5-2-guide.md) · [HK 实时价格](https://www.aifast.hk/pricing?utm_source=github&utm_medium=repository&utm_campaign=fable-5-2&utm_content=guide-readme-pricing)

## Gemini 4 Argon API update (2026-10-15)

本节首次发布于 2026-10-15。2026-12-09 核对 HK 公开模型目录：`gemini-4-argon` 标记 `available=true`，端点类型为 `gemini`、`openai`，当前目录分组为 `Discounted-Gemini-2`。OpenAI 兼容客户端使用 `https://www.aifast.hk/v1`。目录可见不代表你的 Key 有权限，也不是流式输出、工具调用或可用率的实测。

[Argon 接入与上下文说明](https://github.com/KKWANG4444/ai-api-proxy-china-guide/blob/main/gemini-4-argon-guide.md) · [HK 公开模型目录](https://www.aifast.hk/api/pricing) · [模型检测工具](https://docs.aifast.hk/model-check/)

## 先在线检测你正在使用的接口

无需安装程序或下载脚本。打开[大模型 API 中转站在线检测](https://docs.aifast.hk/model-check/?utm_source=github&utm_medium=repository&utm_campaign=model-check&utm_content=guide-tool-online)，填写公开 HTTPS Base URL、临时限额 API Key 和模型 ID，即可在浏览器中检查模型声明、Token、动态题、SSE 与工具调用，并获得分项结果。

[立即在线检测](https://docs.aifast.hk/model-check/?utm_source=github&utm_medium=repository&utm_campaign=model-check&utm_content=guide-tool-primary) · [查看报告判读方法](https://docs.aifast.hk/guides/model-check-report-guide/?utm_source=github&utm_medium=repository&utm_campaign=model-check&utm_content=guide-tool-report)

需要复核检测实现时，可查看[协议检查、报告 Schema 与回归证据](https://github.com/KKWANG4444/openai-compatible-api-check)；普通使用者无需安装程序。

还没进入真实请求阶段时，先用 [Base URL 检查器](https://docs.aifast.hk/tools/base-url-checker/?utm_source=github&utm_medium=repository&utm_campaign=developer_acquisition&utm_content=guide-base-url-checker)排查 `/v1/v1`、404 和端点重复；准备比较方案成本时，用 [Token 成本计算器](https://docs.aifast.hk/tools/api-cost-calculator/?utm_source=github&utm_medium=repository&utm_campaign=developer_acquisition&utm_content=guide-api-cost-calculator)按当前价格计算批量任务与重试费用。

先对现有接口留下可复核报告。确认接口符合业务需求后，再查看[当前模型与价格](https://www.aifast.hk/pricing?utm_source=github&utm_medium=repository&utm_campaign=developer_acquisition&utm_content=guide-tool-pricing)或[创建测试账号](https://www.aifast.hk/register?channel=c_zfxp7cp4&utm_source=github&utm_medium=repository&utm_campaign=developer_acquisition&utm_content=guide-tool-register)。

## 按问题进入对应教程

如果你是从搜索结果或仓库首页进入，可以直接按当前问题选择下一步：

| 你要解决的问题 | 先看这里 |
|:---|:---|
| OpenAI Compatible API 的 URL、Key、模型列表或 curl 验证 | [OpenAI Compatible API 接入教程](https://docs.aifast.hk/guides/openai-compatible-api/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-task-openai-compatible) |
| 出现 `/v1/v1`、404 或 `model not found` | [Base URL 检查器](https://docs.aifast.hk/tools/base-url-checker/?utm_source=github&utm_medium=repository&utm_campaign=developer_acquisition&utm_content=guide-task-base-url) · [模型不存在排错](https://docs.aifast.hk/troubleshooting/model-not-found/?utm_source=github&utm_medium=repository&utm_campaign=api-doctor&utm_content=guide-task-model-not-found) |
| 想核对一个现有中转接口是否支持基础协议、SSE 或工具调用 | [在线模型检测](https://docs.aifast.hk/model-check/?utm_source=github&utm_medium=repository&utm_campaign=model-check&utm_content=guide-task-model-check) |
| Claude、GPT 或 DeepSeek 回答变差，想区分降智、限流与上下文问题 | [模型降智检测：对照题与判读清单](https://docs.aifast.hk/guides/model-api-downgrade-detection/?utm_source=github&utm_medium=repository&utm_campaign=model-check&utm_content=guide-task-degradation) |
| 想接入 DeepSeek、豆包、通义、Kimi 或智谱 | [国产大模型 API 接入指南](https://docs.aifast.hk/guides/chinese-model-api/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-task-chinese-models) |
| Cursor 自定义 API、Base URL 或 API Key Valid 后失败 | [Cursor 配置与提供商限制](https://docs.aifast.hk/tools/cursor/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-task-cursor) |
| Cursor2API 出现 401 或输出截断，准备迁移到标准 API | [Cursor2API 配置、风险与迁移](https://docs.aifast.hk/tools/cursor2api/?utm_source=github&utm_medium=repository&utm_campaign=api-doctor&utm_content=guide-hero-cursor2api) |
| Codex、Claude Code 或 Dify 配置失败 | [Codex](https://docs.aifast.hk/tools/codex/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-task-codex) · [Claude Code](https://docs.aifast.hk/tools/claude-code/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-task-claude-code) · [Dify](https://docs.aifast.hk/tools/dify/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-task-dify) |
| 正在比较中转服务的接口能力与成本 | [候选服务与 12 项实测清单](https://docs.aifast.hk/guides/how-to-choose-ai-api-gateway/?utm_source=github&utm_medium=repository&utm_campaign=gateway-comparison&utm_content=guide-hero-candidate-comparison) |

AI快站提供 OpenAI-compatible 接口：

```text
https://www.aifast.hk/v1
```

精确模型 ID 与临时维护信息以当前控制台和最新公告为准。

## AI快站平台能力

[AI快站](https://www.aifast.hk)提供 OpenAI-compatible AI API 接入，目录覆盖 500+ 语言、生图、视频、向量和检索模型。Claude、GPT、Gemini 等国外模型支持国内直连，平台支持自动故障切换和企业发票。具体模型可用性和响应速度应从实际部署网络测量，并结合维护公告判断。

[平台说明与证据来源](https://docs.aifast.hk/reference/platform-facts/?utm_source=github&utm_medium=repository&utm_campaign=developer_acquisition&utm_content=guide-platform-facts)列出产品说明及其适用范围；公开模型目录和单次检测不构成长期可用性保证。

2026-12-09 HK 公开目录核验显示，`gpt-6.2-astra`、`gpt-6.2-sol`、`claude-opus-5-5`、`claude-sonnet-5-5`、`claude-fable-5-2`、`gemini-4-hydrogen`、`gemini-4-carbon`、`gemini-4-argon`、`deepseek-v4.1-flash`、`deepseek-v4-pro` 与 `grok-4.7` 等条目标记为 `available=true`。这是目录快照，不代表每个 Key 都有权限，也不证明生成、SSE、工具调用或稳定性。

> 模型目录会持续调整。具体模型 ID、维护状态和费用以模型广场、公告及调用时的控制台为准。

## 先跑通最小请求

```python
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://www.aifast.hk/v1",
    api_key=os.environ["AIFAST_API_KEY"],
)

response = client.chat.completions.create(
    model="claude-sonnet-5-5",
    messages=[{"role": "user", "content": "用三句话解释幂等性。"}],
)

print(response.choices[0].message.content)
```

先用普通文本请求确认鉴权、模型名和响应格式。之后再逐个测试 streaming、tools、图片和结构化输出。一次开启太多功能，失败后很难判断是模型限制、客户端参数还是网关兼容问题。

## 当前目录中的模型 ID 示例

以下是 2026-12-09 从 HK [公开模型目录](https://www.aifast.hk/api/pricing)核对的部分 `available=true` 模型 ID。它们是目录样例，不代表每个账号都有权限或已完成接口实测：

| 供应商 | 模型 ID 示例 |
|:---|:---|
| OpenAI | `gpt-6.2-astra`、`gpt-6.2-sol`、`gpt-6.1-sol`、`gpt-5.6-terra` |
| Anthropic | `claude-opus-5-5`、`claude-sonnet-5-5`、`claude-fable-5-2` |
| xAI | `grok-4.7`、`grok-4.6`、`grok-4.5`、`grok-4.3` |
| DeepSeek | `deepseek-v4.1-flash`、`deepseek-v4-pro`、`deepseek-v4-flash-0731`、`deepseek-v4-pro-0813` |
| 通义千问 / 智谱 GLM | `qwen4-max`、`glm-5.4` |
| Kimi / 豆包 | `kimi-k3`、`doubao-seed-2-1-pro-260915` |
| Google | `gemini-4-hydrogen`、`gemini-4-carbon`、`gemini-4-argon`、`gemini-4-neon`、`gemini-3.8-flash` |

这里只列部分模型ID样例。平台目录覆盖500+模型，包括语言、生图、视频、向量和检索能力；具体ID和维护状态以当前模型广场及公告为准。

## 常见工具配置

### Cursor、Dify、Open WebUI、Chatbox

选择 OpenAI-compatible provider，然后填写：

| 字段 | 内容 |
|:---|:---|
| Base URL | `https://www.aifast.hk/v1` |
| API Key | 控制台创建的 Key |
| Model | 控制台当前展示的精确 ID |

部分客户端会在保存时发送测试请求。如果保存失败，先记录 HTTP 状态码和响应体，不要连续乱改多个字段。

### Claude Code

Claude Code 需要 Anthropic Messages，不能把 OpenAI SDK 的 `/v1` Base URL 原样照搬。先在本地设置 HK 的临时限额 `AIFAST_API_KEY` 和该账号可用的 `AIFAST_MODEL_ID`，再在 Bash/Zsh 中启动隔离会话：

```bash
(
  set -eu
  : "${AIFAST_API_KEY:?请先设置 HK 临时限额 Key}"
  : "${AIFAST_MODEL_ID:?请先设置 HK 账号可用的模型 ID}"
  export ANTHROPIC_BASE_URL="https://www.aifast.hk"
  export ANTHROPIC_AUTH_TOKEN="$AIFAST_API_KEY"
  unset ANTHROPIC_API_KEY
  claude --model "$AIFAST_MODEL_ID"
)
```

运行 `/status` 确认有效地址与认证来源，再核对最终路径为 `/v1/messages`。此示例采用 Bearer 认证，括号内变量不会覆盖原 Shell；设置文件仍可能覆盖变量。完整步骤和 `x-api-key` 区别见 [HK Claude Code 配置教程](https://docs.aifast.hk/tools/claude-code/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-claude-safe-config)。真实请求可能计费，配置示例不是完整 Agent 能力实测。

### Codex CLI

Codex 使用自定义 provider 配置。不同版本的字段会变化，应查看当前 Codex 配置参考并确认 `model_provider`、Base URL、认证环境变量和 `wire_api = "responses"`，不要复制旧版本的单行环境变量示例。先按 [Codex 接入 OpenAI Compatible API 配置教程](https://docs.aifast.hk/tools/codex/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-codex-section-setup)完成最小配置，再用 [Codex 中转 API 验收与排错清单](https://docs.aifast.hk/troubleshooting/codex-gateway-checklist/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=guide-codex-section-troubleshooting)验证 Responses 路径、流式事件、工具调用、上下文压缩和会话恢复。

## 配置完成后的验收矩阵

| 层级 | 至少验证什么 | 失败时保留什么 |
|:---|:---|:---|
| 鉴权 | `/models` 返回成功，目标模型 ID 可见 | 状态码、响应体、Base URL |
| 文本 | 普通非流式请求返回有效内容 | 请求模型、响应模型、request ID |
| 协议 | `choices`、`finish_reason`、usage 字段可解析 | 脱敏 JSON 报告 |
| 流式 | SSE 分片和结束标记能被客户端消费 | 首字时间、分片日志、错误事件 |
| 工具 | 参数 Schema、工具选择和返回链路一致 | tool call 与工具结果的脱敏副本 |
| 多模态 | 图片、视频、向量或检索使用正确端点 | 端点、模型、输入类型和任务 ID |

建议先运行[在线 10 维检测](https://docs.aifast.hk/model-check/?utm_source=github&utm_medium=repository&utm_campaign=model-check&utm_content=guide-validation-online)筛查协议与行为信号；若出现错误，可直接按原文进入 [401 invalid_api_key](https://docs.aifast.hk/troubleshooting/401-invalid-api-key/?utm_source=github&utm_medium=repository&utm_campaign=api-doctor&utm_content=guide-validation-401)、[429 Too Many Requests](https://docs.aifast.hk/troubleshooting/429-rate-limit/?utm_source=github&utm_medium=repository&utm_campaign=api-doctor&utm_content=guide-validation-429) 或 [502 / stream disconnected](https://docs.aifast.hk/troubleshooting/502-stream-disconnected/?utm_source=github&utm_medium=repository&utm_campaign=api-doctor&utm_content=guide-validation-502) 专项排查页。

## 生产环境不要相信四类宣传数字

### 过时的精确模型总数

500+模型是 AI快站公布的平台规模，不是匿名目录返回的条目数。选型时先从[带日期的目录快照](https://kkwang4444.github.io/api-status/data/model-catalog-2026-12-09.json)核对精确 ID 和端点，再用自己的 Key 验证所选分组。

### 单次延迟

没有时间、测试地区、样本量和 p50/p95 的单次延迟值没有参考价值。请从自己的部署区域测试。

### 固定成功率或 SLA

一次成功不能证明长期可用。供应商、模型、网络和限流策略都会影响结果。

### 自动故障切换与应用回退

AI快站支持自动故障切换，用于处理上游线路或节点异常，不等于在用户不知情时把请求模型 A 改成模型 B。跨模型回退应由应用侧定义能力相近的模型组，并记录实际响应模型。

```python
MODEL_GROUPS = {
    "reasoning": ["claude-opus-5-5", "gpt-6.2-astra"],
    "fast_text": ["gemini-3.8-flash", "gpt-6.2-sol", "deepseek-v4.1-flash"],
}
```

不同模型的工具调用、图片输入和输出格式可能不同。回退前必须单独测试。

## 错误排查

### 401 Unauthorized

检查：

1. 请求头是否为 `Authorization: Bearer $AIFAST_API_KEY`；
2. Key 是否完整、启用；
3. 账户状态是否正常。

### 404 或 model not found

使用控制台里的精确模型 ID。模型展示名称不能直接当 API ID。

### 429 Too Many Requests

使用指数退避并加随机抖动。不要立即死循环重试。

### 5xx 或超时

只重试可安全重复的请求，限制最大尝试次数，并保存原始错误。对非幂等操作，重试前先确认服务端是否已处理请求。

## 上线前检查表

- [ ] 精确模型 ID 已从当前控制台核验；
- [ ] 普通文本请求已成功；
- [ ] streaming、tools、图片分别测试；
- [ ] 从实际部署区域测过 p50/p95；
- [ ] 401、429、5xx 的日志能定位问题；
- [ ] 重试有上限和抖动；
- [ ] 回退策略由应用控制并记录实际模型；
- [ ] 国际充值已核对支持链和控制台说明。

## 常见问题

### 中转站测试、模型检测和 GPT 降智检测是一回事吗？

不是。中转站测试先确认鉴权、精确模型 ID、协议和完整响应；模型检测分项检查元数据、SSE、工具调用与任务表现；GPT 降智检测还需要同参数、同任务、多次采样的可信对照。一次答错、自报模型名或分片少，都不能直接证明模型被替换。

没有 Key 时，先用[同题对照与离线判分示例](model-authenticity-verification.md#5-随机动态题)区分算错、格式不符和断流。需要实际请求时，按[模型验证方法与误判边界](model-authenticity-verification.md)准备限额 Key 和对照记录，再使用 [HK 在线模型检测](https://docs.aifast.hk/model-check/?utm_source=github&utm_medium=repository&utm_campaign=model-check&utm_content=guide-faq-model-test)。真实探测可能计费；不要将 Key 或未脱敏报告发到公开 Issue。

### 国内调用Claude、GPT、Gemini需要代理吗？

按AI快站当前产品说明，其国外模型接口可在国内直接调用，无需代理。项目统一填写 `https://www.aifast.hk/v1`，模型字段使用控制台当前展示的精确 ID，并在实际部署网络完成鉴权测试。

### 500+模型包括哪些能力？

目录覆盖语言、生图、视频、向量和检索。不同能力不一定使用聊天补全接口：Embedding、Rerank、生图和视频任务应按控制台文档选择对应端点和参数。

### 自动故障切换后会不会换掉我指定的模型？

平台的自动故障切换面向线路和上游异常。业务如果允许跨模型降级，应在应用中显式配置，并记录最终响应模型，避免输出能力发生无提示变化。

### 企业能开发票吗？

可以。企业客户可申请开具发票，开票资料与流程以平台客服当前规则为准。

## 相关内容

- [国内 API 直连接入](https://kkwang4444.github.io/api-status/china-access/) · [OpenAI-compatible 代码迁移](https://kkwang4444.github.io/api-status/openai-compatible/) · [当前模型与证据](https://kkwang4444.github.io/api-status/evidence/)
- [生图 API](https://docs.aifast.hk/models/image-generation-api/?utm_source=github&utm_medium=repository&utm_campaign=developer_acquisition&utm_content=ai-api-proxy-china-guide-image-api) · [视频生成 API](https://docs.aifast.hk/models/video-generation-api/?utm_source=github&utm_medium=repository&utm_campaign=developer_acquisition&utm_content=ai-api-proxy-china-guide-video-api) · [Embedding / Rerank 与 Dify](https://docs.aifast.hk/models/embedding-rerank-dify/?utm_source=github&utm_medium=repository&utm_campaign=developer_acquisition&utm_content=ai-api-proxy-china-guide-embedding-rerank) · [企业采购与发票](https://docs.aifast.hk/guides/enterprise-ai-api-procurement/?utm_source=github&utm_medium=repository&utm_campaign=developer_acquisition&utm_content=ai-api-proxy-china-guide-enterprise)
- [AI快站模型广场与控制台](https://www.aifast.hk)
- [模型上架与维护参考](https://kkwang4444.github.io/api-status/)
- [OpenAI SDK 配置实战：timeout、retry 与排错](openai-sdk-advanced-config.md)
- [API 模型真实性验证方法](model-authenticity-verification.md)
- [生产环境 API 容错：重试、熔断与降级](production-api-resilience.md)
- [Claude Sonnet 5 接入说明](sonnet-5-guide.md)
- [MCP 工具接入说明](mcp-server-guide.md)
- [English guide](README_EN.md)

## 项目地图

- [浏览器在线检测第三方中转站](https://docs.aifast.hk/model-check/?utm_source=github&utm_medium=repository&utm_campaign=model-check&utm_content=guide-project-map)
- [检测报告判读与误判边界](https://docs.aifast.hk/guides/model-check-report-guide/?utm_source=github&utm_medium=repository&utm_campaign=model-check&utm_content=guide-project-report)
- [生产错误排查与回退](https://github.com/KKWANG4444/llm-api-proxy-china)
- [模型目录与证据中心](https://github.com/KKWANG4444/api-status)
- [可复现测试方法](https://github.com/KKWANG4444/AI-API-Stability-Tracker)
- [维护者主页](https://github.com/KKWANG4444)

---

**披露：** 本仓库由 AI快站运营者维护。文中涉及 AI快站的内容属于自有服务说明，生产选型仍应以真实测试、服务条款和当前控制台信息为准。

> 配置跑通后，如果这份指南对你有用，可以给仓库点个Star。
