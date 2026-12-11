# 星流 LLM 多路 Endpoint 验收对比工具

一款用于 LLM Endpoint 验收对齐的对比工具。配置 2–4 路 Endpoint（官网直连 / 星流中转 / 公司网关），将同一份验收用例并发发给各路，逐项判定返回是否符合官方基线（PASS / FAIL / INC / SKIP），并排对比哪路对齐、哪路不一致。

同时提供 AI 编码工具（codex / claude-code）接入星流网关的可用性测试：版本下载验证、模型连通性测试、接入配置生成、数据集并发压测。

两种使用形态：

- **浏览器插件**（Chrome MV3）：LLM 真发、GitHub、模型列表由扩展直连（免 CORS）；工具二进制下载验证、端到端测试、配置写入由本地后端承担（可选）。
- **本地服务**（`serve.py` 或编译后的单文件二进制）：托管页面并承担全部本地执行能力，无需安装插件。

API Key 仅存浏览器本地存储，经本机后端内存转发，不落盘、不记日志。

---

## 功能特性

- **多路通道配置**：每路可填模型 / 协议（OpenAI / Anthropic / Responses）/ 模型 ID / Base URL / API Key / 自定义 Headers，支持 2–4 路并排对比。
- **28 个验收用例**：规格参数 10 项（文本 I/O、上下文窗口、输出参数、参数边界、错误返回、鉴权安全、观测字段、思考条目回放）+ 能力 18 项（思考开关、多轮记忆、流式、函数调用、并行调用、结构化输出、多模态、缓存等）。
- **Profile 分级**：smoke（13 项快速验证）/ standard（28 项标准）/ full（28 项全量），按需选择跑测范围。
- **四态判定**：PASS 对齐 / FAIL 未对齐 / INCONCLUSIVE 官网未公布或未真正测到 / SKIP 不适用。通道级错误（401 / 403 / 404）自动识别为「未接通」，不误判 PASS。
- **思考模式开关**：按模型厂商自动注入思考参数（智谱 `thinking.type` / Kimi `thinking` / MiniMax `thinking_enabled` / MiMo `enable_thinking` / OpenAI `reasoning_effort` / Anthropic `thinking.budget_tokens`），非思考模型自动跳过；支持附加属性 JSON 覆盖。
- **实测展开对比**：每个用例行可展开，查看各路 HTTP 状态 / content / reasoning / tool_calls / 原始响应，区分「真跑通」与「请求失败」。
- **对话分析归因**：基于 TF-IDF 向量检索历史验收片段 + LLM 归因，自然语言提问（如「哪几项不一致？为什么 Kimi 判 INC 而 DeepSeek 判 PASS？」）。
- **双主题**：浅色 / 深色，stone + amber 配色，本地偏好记忆。
- **离线退回**：无本地后端时（本地服务模式下）自动禁用真发、退回模拟演示，不报错。
- **多工具测试**：测试 codex / claude-code 接入星流网关的可用性——工具版本号自动从 GitHub Release 获取（支持 4 层 / 7 层代理，API 限流时回退 releases.atom）；模型列表按区域用对应网关 Key 从 `/v1/models` 在线获取（国内 kspmas / 国外 global-kspmas）；真发请求做模型连通性测试；生成对应工具接入配置（codex `config.toml` / claude `settings.json` + 启动命令）。
- **数据集压测**：上传 Responses 请求快照，本机解析为多轮脚本，按并发 × 重复拉起 codex / claude 执行，汇总成功率、P50 / P95 耗时与失败分类，可导出报告。

---

## 目录结构

```
.
├── serve.py                      # 本地代理 + 静态服务（/healthz /proxy /tool /tooltest /cfg /dljob /datasetrun /clearcache）
├── build.sh                      # PyInstaller 打包：serve.py → 单文件二进制
├── serve.spec                    # PyInstaller spec（静态页随二进制打包）
├── extension/                    # Chrome MV3 插件（自包含）
│   ├── manifest.json             # MV3 配置（cookies / declarativeNetRequest / <all_urls>）
│   ├── background.js             # 直连转发 + console-v2 请求头改写 + Cookie 自动读取
│   ├── popup.html/css/js         # 工具栏入口（两页入口 + 本地后端状态）
│   └── pages/
│       ├── llmabacus.html/js     # 主版本：4-tab 验收对比（默认页）
│       ├── multitool.html/js     # 多工具测试：codex / claude-code 接入 + 数据集压测
│       ├── api.js                # 双模请求层（扩展直连 / 本地转发自动切换）
│       └── _data.js              # CATALOG 模型树（5 厂商 35 模型）+ PLAN 28 用例
├── packaging/                    # macOS PKG / Linux DEB+RPM / Windows EXE 与 Windows 服务
│   ├── macos/                    # build-pkg.sh、LaunchAgent plist
│   ├── linux/                    # build-packages.sh、systemd unit、DEB 控制文件
│   ├── windows/                  # Inno Setup 脚本 + Go 服务包装
│   ├── smoke_test.py             # 打包产物冒烟测试
│   └── requirements-build.txt    # 固定版本构建依赖（PyInstaller）
└── .github/workflows/package.yml # GitHub Actions：插件 ZIP / macOS PKG / Linux DEB+RPM / Windows EXE
```

---

## 快速开始

### 方式一：浏览器插件（推荐）

1. 克隆仓库：

   ```bash
   git clone https://github.com/zzc19981125/llm-benchmark-jsy.git
   ```

2. Chrome 打开 `chrome://extensions` → 开启「开发者模式」→「加载已解压的扩展程序」→ 选择 `extension/` 目录。点工具栏图标即可打开两个页面。

3. （可选，工具测试 / 下载验证 / 配置写入 / 数据集压测需要）启动本地后端——有 Python 直接跑，没有就用二进制：

   ```bash
   python serve.py            # 有 Python 3 时
   # 或构建单文件二进制（在目标平台上执行，PyInstaller 不交叉编译）：
   pip install -r packaging/requirements-build.txt
   sh build.sh                # 产物 dist/starflow-backend
   ./dist/starflow-backend
   ```

### 方式二：本地服务（不开插件）

```bash
git clone https://github.com/zzc19981125/llm-benchmark-jsy.git
cd llm-benchmark-jsy
python serve.py
```

浏览器打开 **http://127.0.0.1:8000/** ——默认即 LLM 验收对比页；多工具测试页在 http://127.0.0.1:8000/multitool.html 。旧路径 `prototype-llmabacus.html` / `prototype-multitool.html` 自动兼容。

无需构建，原生 HTML + JavaScript；本地后端依赖 Python 3（或使用编译好的单文件二进制）。

### 方式三：安装包与开机自启

推送 `v*` 标签或手动运行 `Build installers` workflow 后，GitHub Actions 自动生成并发布：

- macOS：`starflow-backend-<版本>-macos-<架构>.pkg`，安装到 `/usr/local/bin` 并通过 LaunchAgent 登录自启。
- Linux：`starflow-backend_<版本>_amd64.deb` 与 `starflow-backend-<版本>-1.x86_64.rpm`，安装到 `/usr/bin` 并由 `starflow-backend.service` 开机自启。
- Windows：`starflow-backend-<版本>-windows-x64-setup.exe`，安装后注册 `starflow-backend` 系统服务，以 `LocalService` 最小权限运行。
- 浏览器插件：`starflow-extension-<版本>.zip`。

所有安装包均监听 `http://127.0.0.1:8000/`。常用服务命令：

```bash
# Linux
systemctl status starflow-backend
systemctl enable --now starflow-backend
journalctl -u starflow-backend -f
```

```powershell
# Windows（管理员 PowerShell）
sc.exe query starflow-backend
sc.exe start starflow-backend
sc.exe stop starflow-backend
```

```bash
# macOS
launchctl print gui/$(id -u)/com.starflow.backend | head
```

发布附件同时包含所有安装包的 `SHA256SUMS.txt`。

### 功能降级矩阵

| 功能 | 插件（无本地后端） | 插件 + 本地二进制 | 本地服务 |
|---|---|---|---|
| LLM 真发对比 / 连通性测试 | ✅ 扩展直连 | ✅ | ✅（经 /proxy） |
| GitHub 版本列表 / 7 层代理 | ✅ | ✅ | ✅ |
| 4 层上游代理（gost 等） | ❌ 需本地后端 | ✅ | ✅ |
| 模型列表（网关 `/v1/models`） | ✅ 扩展直连 | ✅ | ✅（经 /proxy） |
| 下载并验证 / 工具测试 / 配置写入 / 数据集压测 | ❌ | ✅ | ✅ |

---

## 使用

### LLM 验收对比（默认页）

打开页面后进入「发起测试」tab，点击「编辑通道」，为每路填入：

| 配置项 | 示例 |
|---|---|
| 模型 | DeepSeek · DeepSeek-V4-Pro |
| 协议 | openai / anthropic / responses |
| 模型 ID | deepseek-v4-pro |
| Base URL | https://api.deepseek.com |
| API Key | sk-... |
| Headers | （可选）自定义 JSON 头 |

勾选「真发」→ 点击「启动验收」。请求将经扩展直连或 `serve.py` /proxy 转发到各路真实 Endpoint，逐用例判定四态。

**跑测流程：**

1. **发起测试**：配置通道、选择 Profile（smoke / standard / full）、勾真发、启动。
2. **进行中**：实时查看各用例 × 通道的判定状态，summary 卡 + 进度条 + 分类表格。
3. **已完成**：多路并排对比表，每用例一行各路一列，末列标注一致性。点击「展开」查看各路实测返回。
4. **对话分析**：选择分析员通道，自然语言提问验收结果。

**Profile 与四态：**

| Profile | 用例数 | 用途 |
|---|---|---|
| smoke | 13 | 快速验证，只跑 P0 主链路 |
| standard | 28 | 标准验收 |
| full | 28 | 全量验收 |

| 状态 | 含义 |
|---|---|
| PASS | 与官方基线对齐 |
| FAIL | 与官方基线不一致 |
| INCONCLUSIVE | 官网未公布，或通道未接通（401 / 403 / 404），未真正测到 |
| SKIP | 不适用（如非思考模型不测思考参数） |

**如何判断真跑通：**

1. **展开看 content**：有模型真实回复（如 `SPEC_TEXT_OK`、一段中文、JSON），不是空。
2. **看耗时**：有真实 `ms` 数（模拟模式没有）。
3. **连跑两次结果不同**：模拟模式是种子确定的，真发会有网络 / 采样波动。

### 多工具测试

打开插件里的「多工具测试」（或本地服务 http://127.0.0.1:8000/multitool.html ）：

1. **选工具与模型**：工具下拉（codex / claude-code），版本下拉自动从 GitHub Releases（`openai/codex` / `anthropics/claude-code`）获取全部版本（默认最新正式版，列表接口受限时回退最新版；预发布标注）；模型分「国内 / 国外」两个选项，**模型列表在线获取**——填好对应网关 API KEY 后自动拉取：国内用 kspmas 的 Key 拉 `kspmas.ksyun.com/v1/models`，国外用 global-kspmas 的 Key 拉 `global-kspmas.ksyun.com/v1/models`（也可点「刷新模型列表」手动重拉），只保留文本对话模型填充下拉（嵌入 / 重排序 / 图片 / 视频 / 语音模型排除）。网关地址按「模型来源」固定、无需输入（国内 `https://kspmas.ksyun.com/v1` ↔ 国外 `https://global-kspmas.ksyun.com/v1`，切换自动跟随）；Key 为**单个「网关 API KEY」输入框**，标签随「模型来源」显示「（国内）」/「（国外）」，两把 Key 分开存本机 localStorage、切换区域自动带出对应那把。
2. **GitHub 代理（境内访问失败时启用）**：4 层代理填 `http://10.0.0.1:8080`（gost / shadowsocks 等自建 HTTP 代理，经本地后端转发，插件模式需启动二进制）；7 层代理填 `https://gh-proxy.com` 这类公开代理（自动把完整 GitHub 地址拼接在代理地址后）。
3. **模型详情**：选中模型后自动用 Key 拉取网关 `/v1/models` 详情（上下文 / 输出上限 / 输入输出模态 / 定价 / `owned_by`）。
4. **模型连通性测试 / 工具测试**：填网关 API KEY 与测试 Prompt。**模型协议检测**四档可选：Auto（从模型标记的协议起依次尝试 chat → responses → anthropic，首个通过即用，结果卡显示每个协议的探测轨迹）/ Completion（`/v1/chat/completions`）/ Anthropic（`/v1/messages`，`x-api-key` 鉴权）/ Responses（`/v1/responses`，codex 工具测试默认）。**工具测试**拉起所选工具（优先页面所选版本二进制，与「下载并验证」同一套下载逻辑、缓存复用）用完整网关路径 + 所选模型端到端跑一次——codex 写临时配置目录执行 `codex exec`，claude-code 走 `ANTHROPIC_BASE_URL` / `ANTHROPIC_AUTH_TOKEN` 环境变量执行 `claude -p`，结果卡显示工具路径、退出码与完整输出。
5. **下载并验证**：点版本号旁的「下载并验证」，本地后端自动识别平台（macOS / Linux / Windows × x86_64 / arm64），从 GitHub Release 下载对应资产（优先直拼确定性 URL，绕开 API 限流；可走 4 / 7 层代理），解压到临时目录重命名为 `工具名-版本号`，执行 `--version` 验证。
6. **配置生成**：自动生成对应工具配置与环境变量、启动命令（codex: `~/.codex/config.toml` + `STARFLOW_API_KEY`；claude: `~/.claude/settings.json` 自含 `ANTHROPIC_BASE_URL` 与 Key），一键复制；点「覆盖配置文件」直接覆盖真实配置文件，覆盖后即可直接启动工具。

### 数据集压测

上传 Responses 请求快照（`snapshot` JSON / JSONL / 拼接文本，可含报错段）——本机解析出多轮脚本用例（`input` 里按序 user 文本为轮次、`instructions` 并入首轮、reasoning / 工具轮不注入），按**并发 × 重复**拉起工具执行：

- codex：`exec` + `exec resume --last` 多轮续会话；
- claude：`-p` + `--resume`；
- 哨兵词可选（输出必须包含才算通过）；
- 结果逐用例逐轮展示，并汇总成功率 / P50·P95 耗时 / 失败分类；快照 HTML 转义自动反转义；
- 支持多版本对比压测（每个勾选版本各跑一遍全部用例），可导出 txt 报告。

---

## 验收用例清单

共 28 条：规格参数 10 条 + 能力 18 条。smoke 档 13 条，standard / full 档 28 条。

### 规格参数（Specifications，10 条）

| # | 用例 | ID | 优先级 | Profile |
|---|---|---|---|---|
| 1 | 文本输入 / 输出（Text I/O） | `spec_text_io` | P0 | full / smoke / standard |
| 2 | 上下文窗口（Context Window） | `spec_context_window` | P0 | full / smoke / standard |
| 3 | 最大输出参数（Max Output） | `spec_max_output_parameter` | P0 | full / smoke / standard |
| 4 | 最大输出参数（max_completion_tokens） | `spec_max_completion_tokens_parameter` | P0 | full / standard |
| 5 | 最大输出 · 实际生成（Max Output） | `spec_output_generation` | P0 | full / smoke / standard |
| 6 | 请求参数边界（Parameters） | `spec_parameter_boundaries` | P0 | full / standard |
| 7 | 错误信息返回（Invalid Request） | `spec_invalid_request_errors` | P0 | full / standard |
| 8 | 鉴权与安全（Authentication） | `sec_auth_security` | P0 | full / standard |
| 9 | 线上观测字段（Observability） | `obs_usage_and_status_fields` | P0 | full / smoke / standard |
| 10 | 思考条目回放（Reasoning Item Replay） | `spec_reasoning_item_replay` | P1 | full / standard |

### 能力（Capabilities，18 条）

| # | 用例 | ID | 优先级 | Profile |
|---|---|---|---|---|
| 1 | 深度思考（Thinking） | `cap_thinking_enabled` | P0 | full / smoke / standard |
| 2 | 思考模式 · 关闭（Thinking Mode） | `cap_thinking_disabled` | P0 | full / smoke / standard |
| 3 | 多轮对话（Multi-round Chat） | `cap_multi_round_chat` | P0 | full / smoke / standard |
| 4 | 思考力度（Reasoning Effort） | `cap_reasoning_effort` | P1 | full / standard |
| 5 | 流式输出（Streaming） | `cap_streaming` | P0 | full / smoke / standard |
| 6 | 函数调用（Function Calling） | `cap_function_calling` | P0 | full / smoke / standard |
| 7 | 流式工具调用（Stream Tool） | `cap_stream_tool` | P1 | full / smoke / standard |
| 8 | 工具调用鲁棒性（No False Positive） | `cap_tool_no_false_positive` | P1 | full / standard |
| 9 | 工具结果回传（Tool Result） | `cap_tool_result_roundtrip` | P1 | full / standard |
| 10 | 保留思考（Thinking Mode · interleaved） | `cap_preserved_thinking` | P1 | full / standard |
| 11 | 上下文缓存（Cache） | `cap_cache` | P1 | full / smoke / standard |
| 12 | 结构化输出（Struct Output） | `cap_structured_output` | P0 | full / smoke / standard |
| 13 | 结构化输出（JSON Schema） | `cap_json_schema_output` | P1 | full / standard |
| 14 | 多模态输入（Image Input） | `cap_multimodal_image_input` | P1 | full / standard |
| 15 | Partial Mode | `cap_partial_mode` | P1 | full / standard |
| 16 | 工具选择模式 | `cap_tool_choice_modes` | P1 | full / standard |
| 17 | 并行工具调用 | `cap_tool_parallel_calls` | P1 | full / standard |
| 18 | 工具错误恢复 | `cap_tool_error_recovery` | P1 | full / standard |

用例定义与官方基线来源见 `extension/pages/_data.js`（`CATALOG` / `PLAN`），判定逻辑见 `extension/pages/llmabacus.js` 的 `realJudge()`。

---

## API 兼容性

- **协议**：OpenAI-compatible `/v1/chat/completions`（非流式 + 流式 SSE）、`/v1/responses`（Responses API）、Anthropic `/v1/messages`。
- **认证**：OpenAI 用 `Authorization: Bearer`；Anthropic 用 `x-api-key` + `anthropic-version`。
- **Base URL 规范化**：自动补全端点路径——填 `https://api.deepseek.com` 或 `https://api.deepseek.com/v1` 均可；已带 `/chat/completions` / `/v1/messages` / `/v1/responses` 则不再补。
- **max_tokens 兼容**：MiMo / OpenAI o 系列自动改用 `max_completion_tokens`。
- **内置模型基线**：5 家厂商 35 个模型（DeepSeek / Kimi / MiMo / MiniMax / 智谱），含上下文、输出上限、采样参数、限速、价格与官方来源链接。
- **公司网关**：支持星流聚合 API（`kspmas.ksyun.com` / `global-kspmas.ksyun.com`）。

---

## 本地服务端点

`serve.py` 默认监听 `127.0.0.1:8000`，全部端点均带 CORS 头（便于插件页面跨域调用）：

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/healthz` | 存活探测 `{ok:true, service:"starflow-backend"}` |
| GET | `/` | 默认页（`llmabacus.html`，回退 `multitool.html`） |
| GET | `/<file>` | 静态文件（`extension/pages/`），旧路径自动映射 |
| POST | `/proxy` | 转发任意 LLM 请求 `{url, method, headers, body, proxy?}` |
| POST | `/tool` | 下载并 `--version` 验证工具二进制 |
| POST | `/tooltest` | 拉起 codex / claude 做端到端连通性测试 |
| POST | `/cfg` | 写入工具接入配置（临时目录 / 覆盖真实配置文件） |
| POST/GET | `/dljob` | 启动后台下载任务 / 轮询进度 |
| POST/GET | `/datasetrun` | 启动数据集压测 / 轮询进度与结果 |
| POST | `/clearcache` | 清理工具二进制缓存、任务记录与临时目录（运行中任务会拒绝） |

---

## 构建与发布

```bash
# 1. 安装固定版本构建依赖
pip install -r packaging/requirements-build.txt

# 2. 打包单文件二进制（产物 dist/starflow-backend，Windows 为 .exe）
sh build.sh

# 3. 冒烟测试（启动二进制，校验 /healthz 与页面）
python packaging/smoke_test.py dist/starflow-backend

# 4. 平台安装包
sh packaging/macos/build-pkg.sh                 # macOS（需 pkgbuild）
sh packaging/linux/build-packages.sh            # Linux（需 dpkg-deb + rpmbuild）
pwsh packaging/windows/build.ps1 -PackageVersion 1.0.0   # Windows（需 Inno Setup 6 + Go）
```

> PyInstaller 不交叉编译——目标平台是什么就在什么系统上执行构建。CI 见 `.github/workflows/package.yml`，推送 `v*` 标签自动构建 4 平台产物并创建 GitHub Release。

---

## 开发与验证

```bash
# 1. JS 语法检查（扩展页面脚本均为独立文件）
node --check extension/pages/api.js
node --check extension/pages/multitool.js
node --check extension/pages/llmabacus.js
node --check extension/background.js
node --check extension/popup.js

# 2. 启动本地服务
python serve.py

# 3. 页面自检
curl -s http://127.0.0.1:8000/healthz
curl -s http://127.0.0.1:8000/ | grep '<title>'
curl -s http://127.0.0.1:8000/multitool.html | grep '<title>'

# 4. 打包产物冒烟
python packaging/smoke_test.py dist/starflow-backend
```

**技术栈：**

- 无构建步骤、无第三方前端运行时依赖：原生 HTML + 外部 JS + `_data.js` + `serve.py`。
- **扩展**：Chrome MV3（service worker 直连转发、`declarativeNetRequest` 注入禁止头、`chrome.cookies` 自动读控制台 Cookie）；页面脚本已抽出内联以符合扩展 CSP（`script-src 'self'`）。
- **本地后端**：`serve.py` 硬编码端口 8000，线程池处理并发，内存任务表 + 临时目录 + 子进程拉起 codex / claude；`build.sh` 可打包为单文件二进制分发。
- **请求层**：`pages/api.js` 为双模适配器——扩展下走 background 直连 / 本地二进制，`serve.py` 打开时自动回退相对路径，同一份页面两种形态通用。

---

## 隐私与安全边界

- API Key 仅存浏览器 `localStorage`；本地后端转发时只在内存中透传，不记录请求体与 Key、不写日志。
- 插件权限：`cookies`（读星流控制台 Cookie 免粘贴）、`declarativeNetRequest`（向 console-v2 请求注入 `Origin` / `Referer` / `Cookie` 头——浏览器禁止请求代码直接设置）、`<all_urls>`（任意 Endpoint 真发）。
- 本地后端仅监听 `127.0.0.1`，**无鉴权**，请勿将 8000 端口暴露到公网或不可信网络。
- 「覆盖配置文件」会按你填写的内容把网关 Key 写入 `~/.codex/config.toml` / `~/.claude/settings.json`（开启前请知悉，不再需要时自行清理）。
- 「下载并验证」会从 GitHub Release 下载工具二进制并执行 `--version`，请只对可信网络与可信版本使用。
- 无本地后端时（本地服务模式）自动禁用真发并退回模拟模式；官网未公布的参数标 INC，不编造；不适用项标 SKIP，不误判 FAIL。

---

## 许可

系统设计、架构与审校由人类架构师完成，大部分代码 token 由 AI 合成。允许免费使用、修改、分发（包括将代码投喂给其他大语言模型），唯一条件是保留原始仓库链接与作者 / 架构师署名。

本项目不接受 Pull Request，但欢迎通过 Issue 参与讨论，并提出更多改进建议。

Pull requests are not accepted for this project; however, discussions via Issues and further suggestions are more than welcome.
