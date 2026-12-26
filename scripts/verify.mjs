import { access, readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path) => readFile(resolve(root, path), 'utf8');
const [html, readme, readmeEn, llms, llmsFull, robots, sitemap] = await Promise.all([
  read('index.html'),
  read('README.md'),
  read('README_EN.md'),
  read('llms.txt'),
  read('llms-full.txt'),
  read('robots.txt'),
  read('sitemap.xml'),
]);
const errors = [];
for (const [name, text] of Object.entries({ readme, readmeEn, llms, llmsFull })) {
  const section = text.split('## Gemini 4 Argon API update (2026-10-15)\n')[1]?.split('\n## ')[0] ?? '';
  const prefix = name === 'readme' ? '' : 'en/';
  if (!section.includes(`(https://docs.aifast.hk/${prefix}model-check/)`) || !/2026-10-15[\s\S]*?\d{4}-\d{2}-\d{2}/.test(section)) errors.push(`${name} 的 Argon 入口应保留原锚点、双日期及同语言检测链接`);
}
const authenticity = await read('model-authenticity-verification.md');
for (const filename of ['README.md', 'sonnet-5-guide.md', 'tools-integration-guide.md']) {
  const content = await read(filename);
  if (/export ANTHROPIC_BASE_URL=["']https:\/\/www\.aifast\.hk\/v1/.test(content)) errors.push(`${filename}: Claude Code 仍错误复用 OpenAI SDK 的版本路径`);
  if (!content.includes('https://docs.aifast.hk/tools/claude-code/') || !content.includes('/status')) errors.push(`${filename}: Claude Code 缺少有效配置核验入口`);
}
const expectedCanonical = 'https://kkwang4444.github.io/ai-api-proxy-china-guide/';
const count = (source, pattern) => (source.match(pattern) ?? []).length;
const fixedAvailabilityClaim = /(?:(?:99(?:\.\d+)?|100)\s*[%％]\s*(?:(?:model|模型)\s*)?(?:availability|可用|成功)|(?:可用性|成功率|availability|success rate)\s*(?:为|of|:|：)?\s*(?:99(?:\.\d+)?|100)\s*[%％])/i;

for (const [passed, message] of [
  [count(html, /<title>/g) === 1, 'title 数量不是 1'],
  [count(html, /name="description"/g) === 1, 'description 数量不是 1'],
  [count(html, /rel="canonical"/g) === 1, 'canonical 数量不是 1'],
  [html.includes(`rel="canonical" href="${expectedCanonical}"`), 'canonical 地址错误'],
  [html.includes(`property="og:url" content="${expectedCanonical}"`), 'og:url 地址错误'],
  [robots.includes('sitemap.xml'), 'robots.txt 未声明 sitemap'],
  [sitemap.includes(`<loc>${expectedCanonical}</loc>`), 'sitemap 缺少首页'],
  [sitemap.includes('<lastmod>2026-12-22</lastmod>'), 'Sitemap 修改日期未同步本次更新'],
  [[readme, readmeEn, html, llms, llmsFull].every(text => text.includes('#paired-prompt')), '降智对照题入口不完整'],
  [[html, llmsFull].every(text => text.includes('#pass-rates')), '本地复算入口不完整'],
  [html.indexOf('<div class="actions">') < html.indexOf('<section class="grid">'), 'Pages 接入与检测入口不应埋在长正文之后'],
  [readme.includes('https://www.aifast.hk/v1'), 'README 缺少 Base URL'],
  [readme.startsWith('# 国内 AI API 中转站接入指南：'), 'README 首屏丢失国内 AI API 中转站搜索意图'],
  [readme.slice(0, 3000).includes('OpenAI API 中转') && readme.slice(0, 3000).includes('Claude API 中转') && readme.slice(0, 3000).includes('Gemini API 中转'), 'README 首屏缺少供应商接入搜索意图'],
  [html.includes('<title>国内AI API中转站接入指南'), 'GitHub Pages 标题未承接国内 AI API 中转站搜索意图'],
  [html.includes('"dateModified": "2026-12-22"'), 'JSON-LD dateModified 未同步本次内容更新日期'],
  [!/(572\s*(?:个\s*模型|models?)|GPT[-‐‑‒–—― .]?5\.5|Claude[-‐‑‒–—― .]?4\.7|Claude[-‐‑‒–—― .]?Fable[-‐‑‒–—― .]?5(?![.\-]\d|\d))/iu.test(`${readme}\n${readmeEn}\n${html}\n${llms}\n${llmsFull}`), '公开内容仍包含旧模型数量、旧模型名、已下架模型或旧仓库口径'],
  [readme.includes('500+模型') || readme.includes('500+ 模型'), 'README 缺少当前 500+ 模型口径'],
  [readme.includes('`gpt-5.6-terra`'), 'README 缺少 GPT-5.6 精确目录 ID'],
  [readme.includes('https://www.aifast.hk/register?channel=c_zfxp7cp4&utm_source=github&utm_medium=repository'), 'README 缺少 GitHub 专属注册入口'],
  [readme.slice(0, 1800).includes('guide-hero-check') && readme.slice(0, 1800).includes('guide-hero-start') && readme.slice(0, 1800).includes('guide-hero-register'), 'README 首屏缺少接入、注册或已有接口检测入口'],
  [readme.includes('首次接入、还没有 Key') && readme.includes('已有接口、需要排错') && readme.indexOf('guide-hero-start') < readme.indexOf('guide-hero-check'), 'README 未区分首次接入与已有接口检测'],
  [readmeEn.includes('First-time setup, no API key yet') && readmeEn.includes('Already have an endpoint') && readmeEn.indexOf('guide-hero-start-en') < readmeEn.indexOf('guide-hero-check-en'), '英文 README 未区分首次接入与已有接口检测'],
  [readme.includes('真实探测可能产生调用费用') && readmeEn.includes('real probe requests may incur API charges'), 'README 缺少真实探测费用提醒'],
  [!fixedAvailabilityClaim.test(`${readme}\n${readmeEn}\n${llms}\n${llmsFull}`), 'README 或机器可读说明重新出现未经测量的固定成功率'],
  [!fixedAvailabilityClaim.test(html), 'Pages 正文或结构化数据重新出现固定可用性承诺'],
  [!/(?:https?:\/\/)(?:[a-z0-9-]+\.)*aifast\.(?:link|club)\b/i.test(`${readme}\n${readmeEn}\n${html}\n${llms}\n${llmsFull}`), 'HK 公开内容混入 Link 或 Club 域名'],
  [readme.indexOf('guide-hero-check') < readme.indexOf('assets/social-preview.png'), 'README 首屏图片阻断核心检测入口'],
  [readmeEn.includes('https://docs.aifast.hk/en/payment/?utm_source=github') && readmeEn.includes('utm_campaign=international-payment'), 'README_EN 缺少国际支付与账户设置入口'],
  [!readme.includes('下载 API Doctor') && !readmeEn.includes('download API Doctor'), 'README 仍在引导用户下载程序'],
  [readme.includes('https://docs.aifast.hk/start/'), 'README 缺少任务型开始入口'],
  [html.includes('https://docs.aifast.hk/tools/codex/'), 'GitHub Pages 缺少 Codex 配置入口'],
  [html.includes('https://docs.aifast.hk/troubleshooting/codex-gateway-checklist/'), 'GitHub Pages 缺少 Codex 排错入口'],
  [readme.includes('https://docs.aifast.hk/tools/codex/'), 'README 缺少 Codex 配置入口'],
  [readmeEn.includes('https://docs.aifast.hk/en/tools/codex/'), 'README_EN 缺少英文 Codex 配置入口'],
  [readme.includes('https://docs.aifast.hk/guides/openai-compatible-api/') && readmeEn.includes('https://docs.aifast.hk/en/guides/openai-compatible-api/'), 'README 缺少中英文 OpenAI Compatible 接入入口'],
  [readme.includes('https://docs.aifast.hk/tools/cursor/') && readmeEn.includes('https://docs.aifast.hk/en/tools/cursor/'), 'README 缺少中英文 Cursor 配置入口'],
  [readme.includes('https://docs.aifast.hk/tools/cursor2api/?utm_source=github') && readme.includes('https://docs.aifast.hk/troubleshooting/model-not-found/?utm_source=github'), 'README 缺少 Cursor2API 或 model not found 高意图深链'],
  [readme.includes('github.com/KKWANG4444/openai-compatible-api-check') && readmeEn.includes('github.com/KKWANG4444/openai-compatible-api-check/blob/main/README_EN.md'), 'README 缺少可审计检测规则入口'],
  [llms.includes('https://docs.aifast.hk/tools/codex/') && llmsFull.includes('https://docs.aifast.hk/troubleshooting/codex-gateway-checklist/'), '机器可读入口缺少 Codex 配置或排错页'],
  [llms.includes('www.aifast.hk') && llmsFull.includes('www.aifast.hk'), '机器可读入口缺少品牌域名'],
  [llms.includes('https://docs.aifast.hk/start/') && llmsFull.includes('https://docs.aifast.hk/start/'), '机器可读入口缺少任务型开始页'],
  [llms.startsWith('# Domestic AI API relay integration guide') && llmsFull.startsWith('# Domestic AI API relay setup'), '机器可读内容未承接接入仓库定位'],
  [!llms.includes('/tree/main/tools'), '机器可读内容仍包含不存在的 tools 入口'],
  [!llms.includes('openai-compatible-api-check') && !llmsFull.includes('openai-compatible-api-check'), '机器可读入口仍在导向程序仓库'],
  [readme.includes('中转站测试、模型检测和 GPT 降智检测') && readmeEn.includes('gateway tests, model checks and degradation checks'), '双语 README 缺少检测意图与证据边界'],
  [llms.includes('model-authenticity-verification.md') && llmsFull.includes('model-authenticity-verification.md'), '机器可读说明缺少现有检测方法入口'],
  [!authenticity.includes('| head') && !authenticity.includes('What is your exact model name') && !authenticity.includes('| 覆盖率 |'), '检测方法重新引入截断流、自报鉴真或无依据覆盖率'],
  [authenticity.includes('max_retries=0') && authenticity.includes('timeout=30.0') && authenticity.includes('--max-time 30'), '检测示例缺少超时或隐式重试边界'],
  [authenticity.includes('示例不代表任何模型已经通过实测认证') && authenticity.includes('不能据此断言') && authenticity.includes('同一个 Python 文件或交互会话'), '检测方法缺少执行范围、误判或示例依赖说明'],
  [authenticity.includes('https://docs.aifast.hk/guides/quick-start/?utm_campaign=authenticity-check') && authenticity.includes('注册、创建 Key 和首条短请求'), '检测方法缺少无 Key 读者的首次接入路径'],
  [authenticity.includes('#worked-example') && authenticity.includes('完整答复通过率同为 80%（8/10 与 4/5）') && authenticity.includes('合格率是 4/10'), '检测方法缺少可复算的离线案例'],
  [!/(?:[?&])utm_source=github(?:&|$)|(?:[?&])utm_medium=repository(?:&|$)/.test(authenticity), '检测文章不能把 GitHub 来源写死，需按实际引荐来源归因'],
  [!/(?:https?:\/\/)(?:[a-z0-9-]+\.)*aifast\.(?:link|club)\b/i.test(authenticity), 'HK 检测方法混入其他站点'],
]) {
  if (!passed) errors.push(message);
}

for (const [name, content] of Object.entries({ readme, readmeEn, html, llms, llmsFull })) {
  if (content.includes('https://www.aifast.hk/api/ratio_config')) errors.push(`${name}: 公开目录误指向需要登录的配置接口`);
  if (content.includes('[Launch announcement](https://www.aifast.hk/api/status)') || content.includes('/api/status">Launch source')) errors.push(`${name}: 站点状态不是模型公告来源`);
  for (const model of ['gpt-6.2-astra', 'gpt-6.2-sol']) {
    if (!content.includes(model)) errors.push(`${name}: missing GPT-6.2 launch model ${model}`);
  }
}

const carbon = await read('gemini-4-carbon-guide.md');
for (const [name, content] of Object.entries({ readme, readmeEn, html, llms, llmsFull, carbon })) {
  for (const token of ['gemini-4-carbon', '2026-11-11', 'https://www.aifast.hk/v1', 'https://www.aifast.hk/api/pricing', 'https://www.aifast.hk/api/announcements', 'utm_campaign=gemini-4-carbon']) {
    if (!content.includes(token)) errors.push(`${name}: Carbon launch entry missing ${token}`);
  }
}
if (!carbon.includes('--max-time 60') || !carbon.includes('AIFAST_API_KEY:?') || !carbon.includes('本轮没有代你执行')) errors.push('Carbon example lacks key check, timeout or evidence boundary');

const fable = await read('claude-fable-5-2-guide.md');
const legacyFable = /Claude[-‐‑‒–—― .]?Fable[-‐‑‒–—― .]?5(?![.\-]\d|\d)/iu;
if (!legacyFable.test('Claude Fable 5') || legacyFable.test('Claude Fable 5.2') || legacyFable.test('claude-fable-5-2')) errors.push('旧 Fable 型号检查误伤新版或漏掉旧版');
for (const [name, content] of Object.entries({ readme, readmeEn, html, llms, llmsFull, fable })) {
  if (!content.includes('claude-fable-5-2') || !content.includes('2026-11-10')) errors.push(`${name}: 缺少带日期的 Fable 5.2 入口`);
}
if (!fable.includes('--max-time 60') || !fable.includes('AIFAST_API_KEY:?') || !fable.includes('本轮没有代你执行')) errors.push('Fable 示例缺少密钥检查、超时或实测边界');
if (/(?:https?:\/\/)(?:[a-z0-9-]+\.)*aifast\.(?:link|club)\b/i.test(fable)) errors.push('HK Fable 教程混入其他站点');

for (const match of `${authenticity}\n${fable}\n${carbon}`.matchAll(/```(python|bash)\n([\s\S]*?)```/g)) {
  const [command, args] = match[1] === 'python'
    ? ['python3', ['-c', 'import ast,sys; ast.parse(sys.stdin.read())']]
    : ['bash', ['-n']];
  const result = spawnSync(command, args, { input: match[2], encoding: 'utf8', timeout: 10_000 });
  if (result.status !== 0) errors.push(`检测文档 ${match[1]} 示例语法错误：${result.stderr || result.error?.message || '执行失败'}`);
}

for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
  try {
    JSON.parse(match[1]);
  } catch (error) {
    errors.push(`JSON-LD 无法解析：${error.message}`);
  }
}

for (const match of readme.matchAll(/\[[^\]]+\]\((?!https?:|#)([^)]+)\)/g)) {
  const path = match[1].split('#')[0];
  if (!path) continue;
  try {
    await access(resolve(root, path));
  } catch {
    errors.push(`README 本地链接不存在：${path}`);
  }
}

if (errors.length) {
  console.error(`指南审计失败：\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log('指南审计通过：Canonical、SEO、JSON-LD、Sitemap、GEO 与本地链接均正常。');
