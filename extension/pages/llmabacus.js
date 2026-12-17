// ============ 主题 ============
(function () {
    const saved = localStorage.getItem('lla2_theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);

    function sync() {
        const d = document.documentElement.getAttribute('data-theme') === 'dark';
        document.getElementById('iconSun').style.display = d ? 'none' : 'block';
        document.getElementById('iconMoon').style.display = d ? 'block' : 'none';
    }

    sync();
    document.getElementById('themeBtn').onclick = () => {
        const c = document.documentElement.getAttribute('data-theme');
        const n = c === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', n);
        localStorage.setItem('lla2_theme', n);
        sync();
    };
})();

const PLAN_ARR = (function () {
    try {
        return Object.keys(PLAN).some(k => /^\d+$/.test(k)) ? Object.values(PLAN) : (Array.isArray(PLAN) ? PLAN : []);
    } catch (e) {
        return [];
    }
})();
// 只保留各厂商 Coding Plan 套餐额度内可用的模型（其余模型不下发到下拉）
const CODING_WHITELIST = {
    deepseek: ['deepseek-v4-pro', 'deepseek-flash'],
    kimi: ['k3.1-pro', 'k3.1-pro-highspeed', 'kimi-for-coding', 'kimi-for-coding-highspeed'],
    minimax: ['MiniMax-M4'],
    zhipu: ['glm-5.4', 'glm-5.3', 'glm-5.3-flash'],
};
const MODELS = [];
for (const vid of Object.keys(CATALOG)) {
    const v = CATALOG[vid];
    const allow = CODING_WHITELIST[vid];
    if (!allow) continue;                       // 没列入白名单的厂商（如 MiMo）整条跳过
    for (const ver of (v.versions || [])) {
        if (allow.indexOf(ver.id) < 0) continue;
        MODELS.push({vendor: v.name, vendorId: vid, ...ver, api_base: v.api_base_url});
    }
}
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const el = (t, c, h) => {
    const e = document.createElement(t);
    if (c) e.className = c;
    if (h != null) e.innerHTML = h;
    return e;
};
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'
}[c]));

// ============ 思考模式 + 附加请求属性 ============
let THINK_ON = 'auto', THINK_EFFORT = 'high';

function bindSeg(segId, onSel) {
    const seg = $("#" + segId);
    if (!seg) return;
    seg.querySelectorAll('.seg-btn').forEach(b => b.onclick = () => {
        seg.querySelectorAll('.seg-btn').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        onSel(b.dataset.v);
    });
}

bindSeg('thinkSeg', v => {
    THINK_ON = v;
    updateThinkHint();
});
bindSeg('effortSeg', v => {
    THINK_EFFORT = v;
    updateThinkHint();
});

function updateThinkHint() {
    const m = MODELS[+$("#modelSelect").value] || MODELS[0];
    const canThink = isReasoningModel(m);
    const p = thinkParams({model: m, proto: m.protocols && m.protocols[0] ? m.protocols[0] : 'openai'});
    const keys = Object.keys(p);
    let desc;
    if (THINK_ON === 'off') {
        desc = '关闭：不注入思考参数，模型按默认行为';
    } else if (!canThink) {
        desc = '该模型基线 thinking_mode 非支持，不注入思考参数（注入会 400）。如需强制试注入，在右侧附加属性填写';
    } else if (!keys.length) {
        desc = '思考模型但该厂商默认开不可关（如 DeepSeek reasoner），不注入';
    } else {
        desc = '自动注入: ' + keys.map(k => k + '=' + JSON.stringify(p[k])).join(', ') + '。可在右侧附加属性覆盖';
    }
    $("#thinkHint").textContent = desc;
}

// 按厂商/协议算思考参数（附加属性覆盖、null 移除）
function thinkParams(ch, mode = THINK_ON) {
    if (mode === 'off') return {};
    let m = null;
    if (ch.model && typeof ch.model === 'object') m = ch.model; else if (ch.modelIdx != null) m = MODELS[ch.modelIdx];
    const v = m ? m.vendor : '', id = m ? m.id : '', proto = ch.proto || 'openai';
    let p = {};
    // 先按基线判断模型本身是否支持思考；不支持的不注入(注入会 400 unknown parameter)
    const canThink = isReasoningModel(m);
    if (!canThink) {
        p = {}; // 非思考模型:不注入思考参数,模型按默认行为
    } else if (/DeepSeek/i.test(v)) {
        // deepseek-reasoner 默认开不可关;chat 不支持。注入会报错,跳过
        p = {};
    } else if (/智谱|zhipu|glm/i.test(v)) {
        p = {thinking: {type: 'enabled'}};
    } else if (/Kimi|moonshot/i.test(v)) {
        // Kimi Coding 端点拒绝布尔 thinking:true（实测 400），必须用对象形态
        p = {thinking: {type: 'enabled'}};
    } else if (/MiniMax/i.test(v)) {
        // M4 思考强制开启（传 thinking 布尔会 400），用 reasoning_effort 调深度
        const eff = {low: 'low', high: 'high', max: 'max'}[THINK_EFFORT] || 'high';
        p = {reasoning_effort: eff};
    } else if (/MiMo|小米|xiaomi/i.test(v)) {
        p = {enable_thinking: true};
    } else if (proto === 'anthropic') {
        const budget = {low: 1024, high: 8192, max: 16384}[THINK_EFFORT] || 8192;
        p = {thinking: {type: 'enabled', budget_tokens: budget}};
    } else {
        // 通用 OpenAI o 系列兼容:reasoning_effort(max 无对应,映射 high)
        const eff = {low: 'low', high: 'high', max: 'high'}[THINK_EFFORT] || 'high';
        p = {reasoning_effort: eff};
    }
    // 附加属性 JSON 覆盖:重名覆盖,值为 null 从请求移除
    let extra = {};
    try {
        extra = JSON.parse($("#extraProps") ? $("#extraProps").value : '{}') || {};
    } catch (e) {
    }
    Object.keys(extra).forEach(k => {
        if (extra[k] === null) delete p[k]; else p[k] = extra[k];
    });
    return p;
}

function bl(m) {
    const bs = m.baseline || {};
    let srcs = [];
    const ps = (o) => {
        if (o && o.source && /^https?:/.test(o.source) && !srcs.includes(o.source)) srcs.push(o.source);
    };
    if (bs.context_window) ps(bs.context_window);
    if (bs.max_output_tokens) ps(bs.max_output_tokens);
    if (bs.temperature_range) ps(bs.temperature_range);
    if (bs.top_p_range) ps(bs.top_p_range);
    if (bs.concurrency_limit) ps(bs.concurrency_limit);
    if (bs.pricing) ps(bs.pricing);
    if (bs.features) Object.values(bs.features).forEach(ps);
    return {
        ctx: m.context,
        maxOut: m.maxOutput,
        temp: m.temp,
        topp: m.topp,
        feat: m.features || {},
        pricing: m.pricing,
        rl: m.rate_limits,
        protos: m.protocols || [],
        notpub: m.maxOutput === "NOT_PUBLISHED",
        bestFor: bs.best_for || '',
        bpr: bs.pricing || {},
        benchmark: bs.benchmark_scores || null,
        sources: srcs
    };
}

// ============ Tab 切换 ============
function switchTab(name) {
    $$('.tab').forEach(t => t.classList.toggle('active', t.dataset.go === name));
    $$('.tab-pane').forEach(p => p.classList.toggle('active', p.dataset.tab === name));
    if (name === 'running') {
        renderSummary();
        renderGroups();
    }
    if (name === 'done') {
        renderCmp();
        renderBaseline2();
    }
    if (name === 'chat') {
        renderChat();
    }
}

$$('.tab,.foot-links [data-go]').forEach(t => t.onclick = () => switchTab(t.dataset.go));

// ============ 通道管理 ============
let channels = [];

// 服务端 .env 里各厂商 Key 是否就绪（只拿布尔值）
let envKeysUnavailable = false;
API.localGet('/envkeys').then(d => {
    envKeysUnavailable = d?.ok === false || !d;
    ENV_KEYS = envKeysUnavailable ? {} : d;
    if (channels.length) renderCh();
}).catch(() => { });

// 只有星流网关的 Key 由前端填写；原厂 Key 由服务端 .env 注入
function isStarflow(base) {
    return /kspmas\.ksyun\.com/i.test(base || '');
}

// 原厂域名 -> {env, ok} 由服务端 /envkeys 下发，前端不再维护第二份域名表
let ENV_KEYS = {};   // { "api.deepseek.com": {env:"DEEPSEEK_API_KEY", ok:true}, ... }

function vendorKeyState(base) {
    try {
        const host = new URL(base).hostname.toLowerCase();
        for (const d in ENV_KEYS) {
            if (host === d || host.endsWith('.' + d)) {
                const v = ENV_KEYS[d] || {};
                return { domain: d, env: v.env || '', ok: !!v.ok };
            }
        }
    } catch (e) {
    }
    return null;
}

function vendorKeyLabel(base) {
    if (envKeysUnavailable) return '无法读取原厂 Key 配置，请确认本地服务已启动';
    const state = vendorKeyState(base);
    if (!state) return '';
    return state.ok ? '已配置 ' + state.env : '未配置 ' + state.env;
}

function saveCh() {
    try {
        localStorage.setItem('lla2_ch', JSON.stringify(channels.map(c => ({
            id: c.id,                       // 必须持久化，否则刷新后 id 全丢，点「删」会误删全部
            name: c.name,
            kind: c.kind || (isStarflow(c.base) ? 'starflow' : 'vendor'),
            proto: c.proto,
            base: c.base,
            key: c.kind === 'starflow' ? c.key : '',
            headers: c.headers,
            model: c.model,
            modelId: c.modelId,
            modelIdx: c.modelIdx
        }))))
    } catch (e) {
    }
}

function loadCh() {
    try {
        const lc = JSON.parse(localStorage.getItem('lla2_ch') || 'null');
        if (lc) {
            lc.forEach(c => {
                if (c.id == null) c.id = Date.now() + Math.random();   // 历史数据没有 id，补一个
                if (c.kind == null) c.kind = isStarflow(c.base) ? 'starflow' : 'vendor';   // 历史数据补 kind
                if (c.modelIdx == null || c.modelIdx >= MODELS.length || c.modelIdx < 0) {
                    const idx = MODELS.findIndex(m => m.id === c.model || m.id === c.modelId || channelModelId(m, c.kind) === c.modelId);
                    c.modelIdx = idx >= 0 ? idx : 0;
                }
                const selected = MODELS[c.modelIdx];
                if (selected && (!c.modelId || c.modelId === selected.id)) {
                    c.modelId = channelModelId(selected, c.kind);
                }
            });
        }
        return lc;
    } catch (e) {
        return null;
    }
}

// 按协议挑对应端点：openai/responses 走 OpenAI 兼容地址，anthropic 走 Anthropic 地址
function modelBase(m, proto) {
    const b = m && m.api_base;
    if (!b) return '';
    if (typeof b === 'string') return b;
    proto = proto || 'openai';
    if (proto === 'anthropic') {
        return b.anthropic || b.anthropic_recommended || b.openai_compatible || b.openai || Object.values(b)[0] || '';
    }
    if (proto === 'responses') {
        return b.responses || b.openai_compatible || b.openai || Object.values(b)[0] || '';
    }
    return b.openai_compatible || b.openai || Object.values(b)[0] || '';
}

// 统一「该用哪个 Base」：switchKind='model'|'proto' 时 knownBases=[旧地址]；
// realRun 兜底时 knownBases=该模型全部协议地址。
// 语义：current 为空、或命中 knownBases（说明是系统生成的旧地址），才换成当前协议地址；
//       用户自定义的地址（不在 knownBases 内）一律保留。
function resolveBase(m, proto, current, knownBases) {
    if (!m) return current || '';
    const own = modelBase(m, proto);
    if (!own) return current || '';
    if (!current || (knownBases || []).indexOf(current) >= 0) return own;
    return current;
}

// kind: 'starflow' 星流网关（Key 手填） / 'vendor' 原厂通道（Key 走服务端 .env）
function channelModelId(model, kind) {
    if (kind !== 'starflow') return model.id;
    const gatewayIds = {
        'k3.1-pro': 'kimi-k3.1-pro',
        'k3.1-pro-highspeed': 'kimi-k3.1-pro-highspeed',
        'deepseek-v4-pro': 'deepseek-v4-pro-0813',
        'glm-5.4': 'glm-5.4',
        'glm-5.3': 'glm-5.3',
        'glm-5.3-flash': 'glm-5.3-flash'
    };
    return gatewayIds[model.id] || model.id;
}

function addCh(kind) {
    if (channels.length >= 4) {
        return;
    }
    const id = Date.now() + Math.random();
    const m = MODELS[+$("#modelSelect").value];
    const isStar = kind === 'starflow';
    const ch = {
        id,
        kind: isStar ? 'starflow' : 'vendor',
        name: (isStar ? '星流' : '原厂') + (channels.length + 1),
        proto: 'openai',
        base: isStar ? 'https://kspmas.ksyun.com/v1' : modelBase(m, 'openai'),
        key: '',
        headers: '',
        model: m.id,
        modelId: channelModelId(m, isStar ? 'starflow' : 'vendor'),
        modelIdx: +$("#modelSelect").value
    };
    channels.push(ch);
    renderCh();
}

function rmCh(id) {
    if (id == null) return;             // 没有 id 时不删，避免「id 全 undefined 导致全删」
    channels = channels.filter(c => c.id !== id);
    renderCh();
}

function renderCh() {
    const w = $("#channels");
    w.innerHTML = '';
    if (!channels.length) {
        saveCh();
        w.appendChild(el('div', 'empty', '点击「增加」添加通道'));
        $("#chCount").textContent = '0 路';
        return;
    }
    $("#chCount").textContent = channels.length + ' 路';
    channels.forEach((c, idx) => {
        const d = el('div', 'ch-row');
        d.innerHTML = `<div class="ch-row-h"><b>${esc(c.name)}</b><div style="display:flex;gap:5px"><button class="btn ghost sm" data-up>↑</button><button class="btn ghost sm" data-rm>删</button></div></div>
      <div class="ch-field">
        <div class="field"><label>模型</label><select data-m></select></div>
        <div class="field"><label>协议</label><select data-pr><option value="openai">openai</option><option value="anthropic">anthropic</option><option value="responses">responses</option></select></div>
        <div class="field"><label>模型ID</label><input data-mid value="${esc(c.modelId || '')}" placeholder="${esc(c.model || '')}"></div>
        <div class="field"><label>Base URL</label><input data-base value="${esc(c.base || '')}" placeholder="https://..."></div>
        ${c.kind === 'starflow'
                ? '<div class="field"><label>API Key</label><div style="display:flex;gap:4px"><input type="password" data-key value="' + esc(c.key || '') + '"><button class="btn ghost sm" data-tg>显</button></div></div>'
                : '<div class="field"><label>API Key</label><div data-keystate style="font-size:12px;padding:8px 0">' + esc(vendorKeyLabel(c.base)) + '</div></div>'}
        <div class="field"><label>Headers</label><input data-hdr value="${esc(c.headers || '')}"></div>
      </div>`;
        const ms = d.querySelector('[data-m]');
        const keyState = d.querySelector('[data-keystate]');
        MODELS.forEach((mm, i) => {
            const o = document.createElement('option');
            o.value = i;
            o.textContent = mm.vendor + '·' + mm.name;
            if (mm.id === c.model) o.selected = true;
            ms.appendChild(o);
        });
        ms.onchange = e => {
            const newIdx = +e.target.value;
            const newM = MODELS[newIdx];
            const oldM = MODELS[c.modelIdx];
            c.modelIdx = newIdx;
            c.model = newM.id;
            c.modelId = channelModelId(newM, c.kind);
            // 同步「模型ID」输入框（原来只改了数据，没回写 DOM）
            const mi = d.querySelector('[data-mid]');
            if (mi) mi.value = c.modelId;
            const nb = resolveBase(newM, c.proto, c.base, [modelBase(oldM, c.proto)]);
            if (nb !== c.base) {
                c.base = nb;
                const bi = d.querySelector('[data-base]');
                if (bi) bi.value = nb;
            }
            if (keyState) keyState.textContent = vendorKeyLabel(c.base);
            saveCh();
            updateThinkHint();
        };
        d.querySelector('[data-mid]').oninput = e => {
            c.modelId = e.target.value;
            saveCh();
        };
        d.querySelector('[data-pr]').value = c.proto;
        d.querySelector('[data-pr]').onchange = e => {
            const oldP = c.proto;
            c.proto = e.target.value;
            // 协议变了，Base URL 跟着换成对应端点（星流通道不动）
            const cur = MODELS[c.modelIdx];
            const nb2 = resolveBase(cur, c.proto, c.base, [modelBase(cur, oldP)]);
            if (nb2 !== c.base) {
                c.base = nb2;
                const bi = d.querySelector('[data-base]');
                if (bi) bi.value = nb2;
            }
            if (keyState) keyState.textContent = vendorKeyLabel(c.base);
            saveCh();
        };
        d.querySelector('[data-base]').oninput = e => {
            c.base = e.target.value;
            if (keyState) keyState.textContent = vendorKeyLabel(c.base);
            saveCh();
        };
        const keyEl = d.querySelector('[data-key]');
        if (keyEl) keyEl.oninput = e => {
            c.key = e.target.value;
            saveCh();
        };
        d.querySelector('[data-hdr]').oninput = e => {
            c.headers = e.target.value;
            saveCh();
        };
        const tgEl = d.querySelector('[data-tg]');
        if (tgEl) tgEl.onclick = () => {
            const i = d.querySelector('[data-key]');
            i.type = i.type === 'password' ? 'text' : 'password';
        };
        d.querySelector('[data-rm]').onclick = () => rmCh(c.id);
        d.querySelector('[data-up]').onclick = () => {
            if (idx > 0) {
                [channels[idx - 1], channels[idx]] = [channels[idx], channels[idx - 1]];
                renderCh();
            }
        };
        w.appendChild(d);
    });
    saveCh();
}

$("#addCh").onclick = e => {
    e.stopPropagation();
    const menu = $("#addMenu");
    menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
};
document.addEventListener('click', () => {
    const menu = $("#addMenu");
    if (menu) menu.style.display = 'none';
});
document.querySelectorAll('#addMenu [data-add]').forEach(b => {
    b.onclick = e => {
        e.stopPropagation();
        $("#addMenu").style.display = 'none';
        addCh(b.dataset.add);
    };
});
$("#editCh").onclick = () => {
    const e = $("#chEditor");
    e.style.display = e.style.display === 'none' ? 'block' : 'none';
};
$("#closeCh").onclick = () => {
    $("#chEditor").style.display = 'none';
};

// ============ 模型下拉 ============
function initModel() {
    const ms = $("#modelSelect");
    MODELS.forEach((m, i) => {
        const o = document.createElement('option');
        o.value = i;
        o.textContent = `${m.vendor} · ${m.name}`;
        ms.appendChild(o);
    });
    ms.value = 0;
    ms.onchange = () => {
        // 顶部主模型变化时，所有通道跟随（之后仍可单独改某一路）
        const m = MODELS[+ms.value];
        if (m) {
            channels.forEach(c => {
                const oldBase = modelBase(MODELS[c.modelIdx], c.proto);
                c.modelIdx = +ms.value;
                c.model = m.id;
                c.modelId = channelModelId(m, c.kind);
                // 星流通道的 Base URL 固定指向网关，不跟随模型
                if (c.kind !== 'starflow') c.base = resolveBase(m, c.proto, c.base, [oldBase]);
            });
            renderCh();
        }
        renderBaseline();
        renderBaseline2();
        updateThinkHint();
    };
}

// ============ 四态渲染 ============
function resBadge(s, sub) {
    const m = {
        PASS: `<span class="res-pass">PASS</span>`,
        FAIL: `<span class="res-fail">FAIL</span>`,
        INCONCLUSIVE: `<span class="res-inc">INC</span>`,
        SKIP: `<span class="res-skip">SKIP</span>`,
        PENDING: `<span class="res-pending">等待</span>`,
        RUNNING: `<span class="res-running">跑测</span>`
    };
    let r = m[s] || `<span class="res-none">—</span>`;
    if (sub) r += `<span class="res-sub">${esc(sub)}</span>`;
    return r;
}

function priorityPill(p) {
    if (p === 'P0') return `<span class="pill p0">P0</span>`;
    if (p === 'P1') return `<span class="pill p1">P1</span>`;
    if (p === 'P2') return `<span class="pill p2">P2</span>`;
    return '';
}

function profilePills(cs) {
    if (!cs.profiles || !cs.profiles.length) return '';
    return cs.profiles.map(p => `<span class="pill">${esc(p)}</span>`).join('');
}

// ============ summary + 进度 ============
function renderSummary() {
    const run = SIM_RUNS[0];
    const box = $("#summaryBox");
    if (!box) return;
    if (!run) {
        box.innerHTML = '';
        $("#progBar").style.width = '0%';
        $("#progTxt").textContent = '尚未启动验收';
        return;
    }
    const tally = {PASS: 0, FAIL: 0, INCONCLUSIVE: 0, SKIP: 0, PENDING: 0, RUNNING: 0};
    let total = 0;
    run.results.forEach(r => r.perChannel.forEach(p => {
        tally[p.status] = (tally[p.status] || 0) + 1;
        total++;
    }));
    const done = tally.PASS + tally.FAIL + tally.INCONCLUSIVE + tally.SKIP;
    $("#progBar").style.width = (total ? Math.round(done / total * 100) : 0) + '%';
    $("#progTxt").textContent = done + '/' + total + (run.running ? ' 跑测中' : ' 已完成');
    box.innerHTML = `<div class="sum-card total"><div class="num">${total}</div><div class="lbl">总项</div></div>
    <div class="sum-card pass"><div class="num">${tally.PASS || 0}</div><div class="lbl">PASS</div></div>
    <div class="sum-card fail"><div class="num">${tally.FAIL || 0}</div><div class="lbl">FAIL</div></div>
    <div class="sum-card inc"><div class="num">${tally.INCONCLUSIVE || 0}</div><div class="lbl">INC</div></div>
    <div class="sum-card skip"><div class="num">${tally.SKIP || 0}</div><div class="lbl">SKIP</div></div>`;
}

// ============ 分类对比表格 ============
const GROUP_LABELS = {Specifications: '规格参数验收', Capabilities: '能力验收'};

function renderGroups() {
    renderCmp('#groupsBox');
}

// ============ 多路并排对比表 ============
function outCell(p) {
    if (!p) return '<div class="out-empty">无数据</div>';
    const o = p.out;
    if (!o) {
        const note = p.note ? ('· ' + esc(p.note)) : '';
        return `<div class="out-meta"><span class="oh">状态</span> ${resBadge(p.status)} ${p.elapsed ? p.elapsed + 'ms' : ''} ${note}</div><div class="out-empty">模拟模式或无实际输出</div>`;
    }
    let h = `<div class="out-meta"><span class="oh">HTTP</span> ${o.http} <span class="oh">耗时</span> ${p.elapsed || 0}ms ${p.note ? ('· ' + esc(p.note)) : ''}</div>`;
    if (o.usage) h += `<details class="out-row"><summary>usage</summary><pre class="out-pre">in=${o.usage.input} out=${o.usage.output} cached=${o.usage.cached} total=${o.usage.total}</pre></details>`;
    if (o.content) h += `<details class="out-row"><summary>content</summary><pre class="out-pre">${esc(o.content)}</pre></details>`;
    if (o.reasoning) h += `<details class="out-row"><summary>reasoning</summary><pre class="out-pre">${esc(o.reasoning)}</pre></details>`;
    if (o.toolCalls && o.toolCalls.length) h += `<details class="out-row"><summary>tool_calls</summary><pre class="out-pre">${esc(JSON.stringify(o.toolCalls, null, 2).slice(0, 400))}</pre></details>`;
    if (o.text && !o.content && !o.reasoning) h += `<details class="out-row"><summary>原始响应</summary><pre class="out-pre">${esc(o.text)}</pre></details>`;
    if (o.usageChecks) {
        h += `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>检查项</th><th>期望</th><th>实际</th><th>判定</th></tr></thead>
            <tbody>${o.usageChecks.map(check => `<tr><td>${esc(check.name)}</td><td>${esc(check.expected)}</td><td>${esc(check.actual)}</td><td>${resBadge(check.status)}</td></tr>`).join('')}</tbody></table></div>`;
        const usage = o.rounds[0]?.usage;
        if (usage && typeof usage === 'object') {
            h += `<details><summary>Usage 字段树和完整 JSON</summary>
                <pre class="out-pre">${esc(usageStructure(usage).join('\n'))}</pre>
                <pre class="out-pre">${esc(JSON.stringify(usage, null, 2))}</pre></details>`;
        }
    }
    if (o.rounds?.some(round => round.request)) h += '<div data-case-requests></div>';
    return h;
}

function requestLink(result, ri, ci) {
    if (!result?.out?.rounds?.some(round => round.request)) return '';
    return `<button class="btn ghost sm" data-request-link="${ri}:${ci}" aria-expanded="false">查看请求</button>`;
}

function requestCurl(request) {
    const quote = value => "'" + String(value).replaceAll("'", "'\\''") + "'";
    return [
        'curl --request POST ' + quote(request.url),
        ...Object.entries(request.headers).map(([key, value]) => '  -H ' + quote(key + ': ' + value)),
        '  --data-binary ' + quote(request.body)
    ].join(' \\' + '\n');
}

function renderRequests(container, rounds) {
    rounds.forEach((round, index) => {
        const request = round.request;
        if (!request) return;
        const detail = el('details');
        detail.innerHTML = `<summary>第 ${index + 1} 轮 · HTTP ${round.http}</summary>
            <div><button class="btn ghost sm" data-copy="curl">复制 cURL</button>
            <button class="btn ghost sm" data-copy="json">复制完整 JSON</button></div>
            <div class="out-row"><span class="oh">cURL</span><pre class="out-pre" data-preview="curl"></pre></div>
            <div class="out-row"><span class="oh">请求 JSON</span><pre class="out-pre" data-preview="json"></pre></div>
            <button class="btn ghost sm" data-expand hidden>显示完整请求</button>`;
        container.appendChild(detail);
        detail.addEventListener('toggle', () => {
            if (!detail.open || detail.dataset.loaded) return;
            detail.dataset.loaded = 'true';
            const texts = {curl: requestCurl(request), json: JSON.stringify(JSON.parse(request.body), null, 2)};
            const show = full => {
                for (const [kind, text] of Object.entries(texts)) {
                    detail.querySelector(`[data-preview="${kind}"]`).textContent =
                        full || text.length <= 12000 ? text : text.slice(0, 12000) + '\\n…';
                }
            };
            show(false);
            const expand = detail.querySelector('[data-expand]');
            expand.hidden = Object.values(texts).every(text => text.length <= 12000);
            expand.onclick = () => { show(true); expand.hidden = true; };
            detail.querySelectorAll('[data-copy]').forEach(button => {
                button.onclick = async () => {
                    try {
                        await navigator.clipboard.writeText(texts[button.dataset.copy]);
                        button.textContent = '已复制';
                    } catch {
                        button.textContent = '复制失败，可展开后手动复制';
                    }
                };
            });
        });
    });
}

function usageStructure(value, depth = 0) {
    const entries = Object.entries(value).sort(([a], [b]) => a.localeCompare(b));
    return entries.flatMap(([key, child]) => {
        const type = child === null ? 'null' : Array.isArray(child) ? 'array' : typeof child;
        const nested = child !== null && typeof child === 'object';
        const label = Array.isArray(value) ? `[${key}]` : key;
        const line = '  '.repeat(depth) + label + ' (' + type + ')';
        const children = nested ? usageStructure(child, depth + 1) : [];
        return [line, ...children];
    });
}

function usageComparison(result, channels) {
    const labels = channels.map((ch, i) => esc(ch.name || String(i + 1)));
    const usages = result.perChannel.map(p => p.out?.rounds?.[0]?.usage);
    const headers = labels.map(name => `<th>${name} Usage 层级</th><th>${name} 完整 Usage</th>`).join('');
    const cells = usages.map(u => `<td><pre class="out-pre">${u ? esc(usageStructure(u).join('\n')) : '未取得 Usage'}</pre></td><td><pre class="out-pre">${u ? esc(JSON.stringify(u, null, 2)) : '未取得 Usage'}</pre></td>`).join('');
    return `<div class="tbl-wrap"><table class="tbl"><thead><tr>${headers}</tr></thead><tbody><tr>${cells}</tr></tbody></table></div>`;
}

function renderCmp(selector = '#cmpBox') {
    const box = $(selector);
    const showRequestBodies = selector === '#groupsBox';
    const expanded = new Set();
    const showRequests = detail => {
        if (!showRequestBodies) return;
        const result = run.results[+detail.dataset.didx];
        detail.querySelectorAll('.cmp-out-col').forEach((column, ci) => {
            const container = column.querySelector('[data-case-requests]');
            if (container && !container.childElementCount) {
                const out = result.perChannel[ci].out;
                {
                    const request = out.rounds[0].request;
                    if (request) {
                        const pre = el('pre', 'out-pre');
                        pre.textContent = JSON.stringify(JSON.parse(request.body), null, 2);
                        container.appendChild(el('div', 'oh', '请求体'));
                        container.appendChild(pre);
                    }
                }
                renderRequests(container, out.rounds);
            }
        });
    };
    if (box.querySelectorAll) box.querySelectorAll('.cmp-detail').forEach(e => {
        if (e.style.display !== 'none') expanded.add(+e.dataset.didx);
    });
    box.innerHTML = '';
    const run = SIM_RUNS[0];
    if (!run) {
        box.innerHTML = '<div class="empty">启动验收后此处显示多路并排对比</div>';
        $("#cmpCnt").textContent = '';
        return;
    }
    $("#cmpCnt").textContent = run.channels.length + ' 路';
    let h = `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>用例</th>`;
    run.channels.forEach(ch => h += `<th class="t-center">${esc(ch.model.name)}</th>`);
    h += `<th class="t-center">一致?</th><th class="t-center"></th></tr></thead><tbody>`;
    run.results.forEach((r, ri) => {
        const pcs = r.perChannel;
        const sts = pcs.map(p => p.status);
        const uniq = [...new Set(sts)];
        // 通道级错误识别：note 里含 HTTP 401/403/404 说明通道本身没接通，不是模型行为
        const chanErr = pcs.map(p => /HTTP (401|403|404)/.test(p.note || ''));
        const allChanErr = chanErr.every(Boolean);
        const anyPass = sts.some(s => s === 'PASS');
        const anyFail = sts.some(s => s === 'FAIL');
        let consistent, cc;
        if (allChanErr) {
            consistent = '通道未接通';
            cc = 'res-inc';
        } else if (uniq.length === 1 && uniq[0] === 'SKIP') {
            consistent = '全跳过';
            cc = 'res-skip';
        } else if (uniq.length === 1 && uniq[0] !== 'SKIP') {
            consistent = '一致';
            cc = 'res-pass';
        } else {
            consistent = '不一致';
            cc = 'res-fail';
        }
        h += `<tr class="cmp-row" data-idx="${ri}"><td class="c-case"><span class="nm">${esc(r.case.name)}</span><span class="id">${esc(r.case.id)}</span></td>`;
        sts.forEach(s => h += `<td class="c-ch-cell">${resBadge(s)}</td>`);
        h += `<td class="c-ch-cell"><span class="${cc}">${consistent}</span></td>`;
        h += `<td class="c-ch-cell"><button class="btn ghost sm cmp-toggle" data-idx="${ri}">展开</button></td></tr>`;
        h += `<tr class="cmp-detail" data-didx="${ri}" style="display:none"><td colspan="${run.channels.length + 3}"><div class="cmp-detail-inner">`;
        if (showRequestBodies && r.case.id === 'spec_usage_structure') h += usageComparison(r, run.channels);
        h += `<div class="cmp-out-grid" style="grid-template-columns:repeat(${run.channels.length},1fr)">`;
        run.channels.forEach((ch, ci) => {
            const p = r.perChannel[ci];
            h += `<div class="cmp-out-col"><div class="cmp-out-h">${esc(ch.name || ch.model.name)} <span class="cmp-out-tag">${resBadge(p.status)}</span></div>${outCell(p)}</div>`;
        });
        h += `</div></div></td></tr>`;
    });
    h += `</tbody></table></div>`;
    box.innerHTML = h;
    box.querySelectorAll('.cmp-toggle').forEach(btn => btn.onclick = () => {
        const idx = btn.dataset.idx;
        const detail = box.querySelector(`.cmp-detail[data-didx="${idx}"]`);
        const open = detail.style.display !== 'none';
        detail.style.display = open ? 'none' : 'table-row';
        btn.textContent = open ? '展开' : '收起';
        if (!open) showRequests(detail);
    });
    expanded.forEach(idx => {
        const detail = box.querySelector(`.cmp-detail[data-didx="${idx}"]`);
        const btn = box.querySelector(`.cmp-toggle[data-idx="${idx}"]`);
        if (detail) {
            detail.style.display = 'table-row';
            showRequests(detail);
            if (btn) btn.textContent = '收起';
        }
    });
}

// ============ 官网基线 ============
function fmtCtx(n) {
    if (!n) return '<span class="np">未公布</span>';
    return n >= 1e6 ? (n / 1e6) + 'M' : (n >= 1e3 ? (n / 1e3) + 'K' : n);
}

function fmtTPM(t) {
    return t >= 1e6 ? (t / 1e6) + 'M' : (t >= 1e3 ? (t / 1e3) + 'K' : t);
}

function featVal(v) {
    if (v === true) return '<span class="yes">支持</span>';
    if (v === false) return '<span class="no">不支持</span>';
    return '<span class="np">未公布</span>';
}

function baselineHTML() {
    const m = MODELS[+$("#modelSelect").value];
    const b = bl(m);
    let h = `<div class="bl-title">${esc(m.name)}<span class="vendor">${esc(m.vendor)}</span></div>`;
    h += `<div class="bl-grp"><div class="bl-grp-h">基本信息</div><table class="bl-tbl">`;
    h += `<tr><td class="k">上下文</td><td class="v">${b.ctx ? fmtCtx(b.ctx) : '<span class="np">未公布</span>'}</td></tr>`;
    h += `<tr><td class="k">最大输出</td><td class="v">${b.notpub ? '<span class="np">未公布</span>' : (b.maxOut ? fmtCtx(b.maxOut) : '<span class="np">未公布</span>')}</td></tr>`;
    h += `<tr><td class="k">协议</td><td class="v">${esc((m.protocols && m.protocols.length) ? m.protocols.join(' / ') : 'openai')}</td></tr>`;
    if (b.bestFor) h += `<tr><td class="k">适用场景</td><td class="v">${esc(b.bestFor)}</td></tr>`;
    h += `</table></div>`;
    const feat = b.feat || {};
    h += `<div class="bl-grp"><div class="bl-grp-h">能力</div><div class="bl-feat">`;
    [['streaming', '流式'], ['function_calling', '工具调用'], ['vision', '视觉'], ['thinking_mode', '思考'], ['system_prompt', '系统提示']].forEach(p => {
        h += `<div class="fi"><span class="fk">${p[1]}</span><span class="fv">${featVal(feat[p[0]])}</span></div>`;
    });
    h += `</div></div>`;
    h += `<div class="bl-grp"><div class="bl-grp-h">采样参数</div><table class="bl-tbl">`;
    h += `<tr><td class="k">Temp</td><td class="v">${b.temp ? ('[' + (b.temp.min ?? b.temp[0]) + '~' + (b.temp.max ?? b.temp[1]) + '] 默认' + (b.temp.default ?? '—')) : '<span class="np">未公布</span>'}</td></tr>`;
    h += `<tr><td class="k">Top_p</td><td class="v">${b.topp ? ('[' + (b.topp.min ?? b.topp[0]) + '~' + (b.topp[1] ?? b.topp.max) + ']') : '<span class="np">未公布</span>'}</td></tr>`;
    h += `</table></div>`;
    h += `<div class="bl-grp"><div class="bl-grp-h">限速与价格</div><table class="bl-tbl">`;
    let rl = '';
    if (b.rl) {
        if (b.rl.concurrency != null) rl += '并发 ' + b.rl.concurrency;
        if (b.rl.rpm != null) rl += (rl ? ' · ' : '') + 'RPM ' + b.rl.rpm;
        if (b.rl.tpm != null) rl += (rl ? ' · ' : '') + 'TPM ' + fmtTPM(b.rl.tpm);
        if (b.rl.note) rl += '<div style="font-size:10px;color:var(--faint);margin-top:2px">' + esc(b.rl.note) + '</div>';
    }
    h += `<tr><td class="k">限速</td><td class="v">${rl || '<span class="np">未公布</span>'}</td></tr>`;
    const bp = b.bpr || {};
    if (bp.input_cache_hit_per_million != null || bp.input_cache_miss_per_million != null || bp.output_per_million != null) {
        let pr = '';
        const hit = bp.input_cache_hit_per_million, miss = bp.input_cache_miss_per_million, out = bp.output_per_million;
        if (miss != null) pr += '输入 ' + miss;
        if (out != null) pr += (pr ? ' / ' : '') + '输出 ' + out;
        pr += ' 元/M';
        if (hit != null) pr += '<div style="font-size:10px;color:var(--faint);margin-top:2px">缓存命中 ' + hit + '</div>';
        h += `<tr><td class="k">价格</td><td class="v">${pr}</td></tr>`;
    } else h += `<tr><td class="k">价格</td><td class="v"><span class="np">未公布</span></td></tr>`;
    h += `</table></div>`;
    if (b.sources && b.sources.length) {
        h += `<div class="bl-grp"><div class="bl-grp-h">官网来源</div><div class="bl-srcs">`;
        b.sources.forEach(u => {
            h += `<a href="${esc(u)}" target="_blank">${esc(u)}</a>`;
        });
        h += `</div></div>`;
    }
    return h;
}

function renderBaseline() {
    const b = $("#baselineBox");
    if (b) b.innerHTML = baselineHTML();
}

function renderBaseline2() {
    const b = $("#baselineBox2");
    if (b) b.innerHTML = baselineHTML();
}

function bindBlToggle(toggleId, bodyId) {
    const t = $("#" + toggleId);
    if (!t) return;
    t.onclick = () => {
        $("#" + toggleId).classList.toggle('open');
        $("#" + bodyId).classList.toggle('open');
    };
}

bindBlToggle('blToggle', 'blBody');
bindBlToggle('blToggle2', 'blBody2');

// ============ 启动 ============
$("#launchBtn").onclick = async () => {
    const realMode = $("#realMode").checked;
    if (!realMode) {
        if (channels.length < 2) {
            $("#launchNote").textContent = '需至少2路';
            return;
        }
        const profile = $("#profileSelect").value;
        const run = {
            run_id: 'sim_' + Date.now(),
            multi: true,
            profile,
            started_at: new Date().toISOString(),
            running: false,
            channels: channels.map(c => ({model: MODELS[c.modelIdx], base: c.base, proto: c.proto}))
        };
        run.results = simulateMulti(run.channels, profile);
        SIM_RUNS.unshift(run);
        saveRuns();
        $("#launchNote").textContent = '已生成模拟结果';
        renderSummary();
        renderGroups();
        renderCmp();
        switchTab('done');
        return;
    }
    if (channels.length < 1) {
        $("#launchNote").textContent = '请先增加通道';
        return;
    }
    for (const c of channels) {
        if (!c.base) {
            $("#launchNote").textContent = '缺 Base URL';
            return;
        }
        if (c.kind === 'starflow' && !c.key) {
            $("#launchNote").textContent = '缺 API Key';
            return;
        }
        if (!c.modelId) {
            $("#launchNote").textContent = '缺模型ID';
            return;
        }
    }
    $("#launchBtn").disabled = true;
    switchTab('running');
    try {
        await realRun();
        $("#launchNote").textContent = '验收完成';
        switchTab('done');
    } catch (e) {
        $("#launchNote").textContent = '出错:' + (e.message || e);
    } finally {
        $("#launchBtn").disabled = false;
        $("#launchBtn").textContent = '启动验收';
    }
};

function judgeOne(m, p, profile) {
    const b = bl(m);
    if (p === 'cap_multimodal_image_input' && !(b.feat && b.feat.vision === true)) return 'SKIP';
    if (p === 'spec_max_output_parameter' && b.notpub) return 'INCONCLUSIVE';
    if (p === 'spec_parameter_boundaries' && !b.temp) return 'INCONCLUSIVE';
    if (/kimi-k2/.test(m.id) && p === 'spec_parameter_boundaries') return 'SKIP';
    const seed = (m.id + p).length;
    if (seed % 7 === 0) return 'FAIL';
    if (seed % 11 === 0) return 'INCONCLUSIVE';
    if (seed % 13 === 0 && profile === 'smoke') return 'SKIP';
    return 'PASS';
}

function simulateMulti(chans, profile) {
    const plan = PLAN_ARR.filter(c => c.profiles && c.profiles.includes(profile));
    return plan.map(c => ({case: c, perChannel: chans.map(ch => ({ch, status: judgeOne(ch.model, c.id, profile)}))}));
}

// ============ 真发 ============
// api.js 双模：扩展下 background 直连（无 CORS），服务模式下经 serve.py /proxy
async function proxyFetch(url, opt) {
    return API.proxy({
        url, method: opt.method || "POST", headers: opt.headers || {}, body: opt.body || null,
        injectVendorKey: opt.injectVendorKey
    }, {localOnly: opt.localOnly});
}

// 通道级错误识别
function chanErr(r) {
    return r.status === 401 || r.status === 403 || r.status === 404;
}

// 模型该用 max_tokens 还是 max_completion_tokens
function maxTokField(m) {
    if (!m) return 'max_tokens';
    const v = m.vendorId ? CATALOG[m.vendorId] : null;
    const pp = (v && v.platform_params) || m.platform_params;
    if (pp && pp.max_completion_tokens && !pp.max_tokens) return 'max_completion_tokens';
    if (/^o[1-9]/.test(m.id)) return 'max_completion_tokens';
    return 'max_tokens';
}

function toResponsesBody(body) {
    const nb = Object.assign({}, body);
    if (Array.isArray(nb.messages)) {
        const sys = nb.messages.filter(function (x) { return x.role === 'system'; })
            .map(function (x) { return String(x.content || ''); }).join('\n');
        if (sys) nb.instructions = nb.instructions ? (nb.instructions + '\n' + sys) : sys;
        nb.input = nb.messages.filter(function (x) { return x.role !== 'system'; })
            .map(function (x) { return {role: x.role === 'assistant' ? 'assistant' : 'user', content: x.content}; });
        delete nb.messages;
    }
    if (nb.max_tokens != null) { nb.max_output_tokens = nb.max_tokens; delete nb.max_tokens; }
    if (nb.max_completion_tokens != null) { nb.max_output_tokens = nb.max_completion_tokens; delete nb.max_completion_tokens; }
    delete nb.stream_options;
    return nb;
}

// 按模型转换 max_tokens 字段（MiMo / o 系列）
function buildBody(m, body, proto) {
    if (proto === 'anthropic') return body;
    if (proto === 'responses') return toResponsesBody(body);
    const f = maxTokField(m);
    if (f === 'max_completion_tokens' && body.max_tokens != null) {
        body.max_completion_tokens = body.max_tokens;
        delete body.max_tokens;
    }
    return body;
}

// 按 proto 拼 endpoint
function chatUrl(base, proto) {
    proto = proto || 'openai';
    let b = (base || "").trim().replace(/\/$/, "");
    if (!b) return "";
    if (proto === 'responses') {
        if (/\/v\d+\/responses$/.test(b)) return b;
        if (/\/v\d+$/.test(b)) return b + "/responses";   // 智谱 …/paas/v4 → …/paas/v4/responses
        return b + "/v1/responses";
    }    
    if (proto === 'anthropic') {
        if (/\/v\d+\/messages$/.test(b)) return b;
        if (/\/v\d+$/.test(b)) return b + "/messages";
        return b + "/v1/messages";
    }
    if (/\/chat\/completions$/.test(b)) return b;
    if (/\/v1$/.test(b)) return b + "/chat/completions";
    if (/\/v4$/.test(b)) return b + "/chat/completions";   // 智谱 Coding 端点 …/paas/v4
    return b + "/v1/chat/completions";
}

// 从 gPrompt 提取大写哨兵词
function extractSentinel(prompt) {
    const m = String(prompt || "").match(/[A-Z][A-Z0-9_]{3,}/);
    return m ? m[0] : null;
}

async function callAPI(ch, body, noThink) {
    if (!noThink) Object.assign(body, thinkParams(ch, ch.thinkMode));
    const proto = ch.proto || 'openai';
    const m = ch.model || (ch.modelIdx != null ? MODELS[ch.modelIdx] : null);
    body = buildBody(m, body, proto);
    const url = chatUrl(ch.base, proto);
    let headers = {"Content-Type": "application/json", "Accept": "application/json"};
    if (proto === 'anthropic') {
        if (ch.key) headers["x-api-key"] = ch.key;
        headers["anthropic-version"] = "2023-06-01";
        // system 消息提取到 top-level
        if (body.messages) {
            const sys = body.messages.find(x => x.role === 'system');
            if (sys) {
                body.system = sys.content;
                body.messages = body.messages.filter(x => x.role !== 'system');
            }
        }
        if (!body.max_tokens && !body.max_completion_tokens) body.max_tokens = 1024;
        // tools 格式转换
        if (body.tools) body.tools = body.tools.map(t => ({
            name: t.function.name, description: t.function.description, input_schema: t.function.parameters
        }));
        if (body.tool_choice && typeof body.tool_choice === 'string') {
            const map = {auto: {type: 'auto'}, required: {type: 'any'}, none: {type: 'none'}};
            body.tool_choice = map[body.tool_choice] || {type: 'auto'};
        }
    } else {
        if (ch.key) headers["Authorization"] = "Bearer " + ch.key;
    }
    if (ch.headers) {
        try {
            Object.assign(headers, JSON.parse(ch.headers));
        } catch (e) {
        }
    }
    if (ch.injectVendorKey === false) {
        for (const name of Object.keys(headers)) {
            if (/^(authorization|x-api-key)$/i.test(name)) delete headers[name];
        }
        if (ch.key) {
            if (proto === 'anthropic') headers['x-api-key'] = ch.key;
            else headers.Authorization = 'Bearer ' + ch.key;
        }
    }
    const encodedBody = JSON.stringify(body);
    const r = await proxyFetch(url, {
        method: "POST", headers, body: encodedBody,
        localOnly: ch.kind === 'vendor' || !!vendorKeyState(ch.base),
        injectVendorKey: ch.injectVendorKey
    });
    let json = null;
    try {
        json = JSON.parse(r.text);
    } catch (e) {
    }
    return {
        ok: r.ok, status: r.status, text: r.text, json, proto,
        request: requestSnapshot(url, headers, encodedBody, ch.injectVendorKey)
    };
}

function requestSnapshot(url, headers, body, injectVendorKey) {
    let safeUrl;
    try {
        safeUrl = new URL(url);
    } catch {
        return {url: '<URL>', headers: {'Content-Type': 'application/json'}, body};
    }
    safeUrl.username = '';
    safeUrl.password = '';
    for (const key of new Set(safeUrl.searchParams.keys())) {
        if (/key|token|secret|auth|signature|password/i.test(key)) safeUrl.searchParams.set(key, 'REPLACE_ME');
    }
    const safeHeaders = Object.fromEntries(Object.entries(headers).map(([key, value]) => {
        if (/^authorization$/i.test(key)) return [key, /^Bearer /i.test(value) ? 'Bearer <API_KEY>' : '<CREDENTIAL>'];
        if (/key|token|secret|cookie|credential|auth|signature|password/i.test(key)) return [key, '<CREDENTIAL>'];
        return [key, value];
    }));
    const hasAuth = Object.keys(headers).some(key => /^(authorization|x-api-key)$/i.test(key));
    if (!hasAuth && injectVendorKey !== false && vendorKeyState(url)?.ok) {
        if (safeUrl.pathname.endsWith('/messages')) safeHeaders['x-api-key'] = '<API_KEY>';
        else safeHeaders.Authorization = 'Bearer <API_KEY>';
    }
    return {url: String(safeUrl), headers: safeHeaders, body};
}

function rawUsage(response) {
    if (response.json) return response.json.usage ?? response.json.response?.usage ?? null;
    let usage = null;
    for (const line of (response.text || '').split(/\r?\n/)) {
        if (!line.startsWith('data:')) continue;
        let event;
        try {
            event = JSON.parse(line.slice(5));
        } catch {
            continue;
        }
        const reported = event?.response?.usage ?? event?.message?.usage ?? event?.usage;
        if (reported && typeof reported === 'object') usage = {...usage, ...reported};
    }
    return usage;
}

// 按 proto 解析响应
function pickContent(j, proto) {
    proto = proto || 'openai';
    try {
        if (proto === 'anthropic') return (j.content || []).filter(b => b.type === 'text').map(b => b.text || '').join('');
        if (proto === 'responses') {
            const out = j.output || [];
            const msgs = out.filter(b => b.type === 'message');
            return msgs.map(m => (m.content || []).filter(c => c.type === 'output_text').map(c => c.text || '').join('')).join('');
        }
        return j.choices[0].message.content || "";
    } catch (e) {
        return "";
    }
}

function pickReasoning(j, proto) {
    proto = proto || 'openai';
    try {
        if (proto === 'anthropic') return (j.content || []).filter(b => b.type === 'thinking').map(b => b.thinking || '').join('');
        if (proto === 'responses') {
            const rs = (j.output || []).filter(b => b.type === 'reasoning');
            return rs.map(r => (r.summary || []).map(sp => sp.text || '').join('')).join('');
        }
        return j.choices[0].message.reasoning_content || j.choices[0].message.reasoning || "";
    } catch (e) {
        return "";
    }
}

function pickToolCalls(j, proto) {
    proto = proto || 'openai';
    try {
        if (proto === 'anthropic') return (j.content || []).filter(b => b.type === 'tool_use') || null;
        if (proto === 'responses') {
            const fc = (j.output || []).filter(b => b.type === 'function_call');
            return fc.length ? fc : null;
        }
        return j.choices[0].message.tool_calls || null;
    } catch (e) {
        return null;
    }
}

// 各协议 usage 归一化：{input, output, cached, total}
function pickUsage(j, proto) {
    proto = proto || 'openai';
    try {
        const u = j && j.usage;
        if (!u) return null;
        let input = 0, output = 0, cached = 0, total = 0;
        if (proto === 'anthropic') {
            input = u.input_tokens || 0;
            output = u.output_tokens || 0;
            cached = u.cache_read_input_tokens || 0;
        } else if (proto === 'responses') {
            input = u.input_tokens || 0;
            output = u.output_tokens || 0;
            cached = (u.input_tokens_details && u.input_tokens_details.cached_tokens) || 0;
        } else {
            input = u.prompt_tokens || 0;
            output = u.completion_tokens || 0;
            cached = (u.prompt_tokens_details && u.prompt_tokens_details.cached_tokens)
                  || u.cached_tokens || 0;
        }
        total = u.total_tokens || (input + output);
        if (!input && !output && !total) return null;
        return {input, output, cached, total};
    } catch (e) {
        return null;
    }
}

function sSlice(s) {
    return String(s == null ? "" : s).slice(0, 140);
}

function failRes(r, note) {
    if (chanErr(r)) return {
        status: "INCONCLUSIVE", note: "通道未接通 HTTP " + r.status + (r.text ? (" · " + sSlice(r.text)) : "")
    };
    return {status: "FAIL", note: note + " HTTP " + r.status + (r.text ? (" · " + sSlice(r.text)) : "")};
}

function isReasoningModel(m) {
    const b = bl(m);
    return !!(b.feat && b.feat.thinking_mode === true);
}

function jsonFromText(t) {
    if (!t) return null;
    let s = String(t).trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```\s*$/, "");
    if (s[0] === "{" || s[0] === "[") {
        try {
            return JSON.parse(s);
        } catch (e) {
        }
    }
    const m = s.match(/(\{[\s\S]*\}|\[[\s\S]*\])/);
    if (m) {
        try {
            return JSON.parse(m[0]);
        } catch (e) {
        }
    }
    return null;
}

function usageChecks(usage, model, proto, thinking) {
    const checks = [];
    const input = proto === 'openai' ? 'prompt_tokens' : 'input_tokens';
    const output = proto === 'openai' ? 'completion_tokens' : 'output_tokens';
    const fields = proto === 'anthropic' ? [input, output] : [input, output, 'total_tokens'];
    const deepseekChat = proto === 'openai' && model.vendorId === 'deepseek';
    const cachedPath = 'prompt_tokens_details.cached_tokens';
    const hit = 'prompt_cache_hit_tokens';
    const miss = 'prompt_cache_miss_tokens';
    const reasoning = 'completion_tokens_details.reasoning_tokens';
    if (deepseekChat) fields.push(cachedPath, hit, miss);

    const value = path => path.split('.').reduce((node, key) => node?.[key], usage);
    const count = path => Number.isInteger(value(path)) && value(path) >= 0;
    const describe = path => value(path) === undefined ? '缺失' : JSON.stringify(value(path));
    const add = (name, expected, actual, pass) => checks.push({name, expected, actual, status: pass ? 'PASS' : 'FAIL'});
    const invalid = fields.filter(path => !count(path));
    add('Usage 字段树完整性', fields.join(' / '), invalid.length
        ? invalid.map(path => path + ' = ' + describe(path)).join('；')
        : '所列字段均为非负整数', invalid.length === 0);

    const equal = (left, right) => {
        const paths = [left, ...right];
        const expected = left + ' = ' + right.join(' + ');
        const available = paths.every(count);
        const actual = available
            ? value(left) + ' vs ' + right.map(value).join(' + ') + ' = ' + right.reduce((sum, path) => sum + value(path), 0)
            : paths.map(path => path + ' = ' + describe(path)).join('；');
        add('Token 恒等式', expected, actual, available && value(left) === right.reduce((sum, path) => sum + value(path), 0));
    };
    if (proto !== 'anthropic') equal('total_tokens', [input, output]);
    if (deepseekChat) {
        equal(input, [hit, miss]);
        equal(cachedPath, [hit]);
        if (thinking) add('思考 Token 统计', reasoning + ' > 0', describe(reasoning), count(reasoning) && value(reasoning) > 0);
    }
    return checks;
}

function usageVerdict(checks) {
    const failures = checks.filter(check => check.status === 'FAIL').length;
    const inconclusive = checks.some(check => check.status === 'INCONCLUSIVE');
    return {
        status: failures ? 'FAIL' : inconclusive ? 'INCONCLUSIVE' : 'PASS',
        note: checks.length + ' 项检查，' + failures + ' 项不一致'
    };
}

function compareUsageWithVendor(run) {
    const result = run.results.find(row => row.case.id === 'spec_usage_structure');
    if (!result) return;
    const paths = (object, prefix = '') => Object.entries(object).flatMap(([name, value]) => {
        const path = prefix + name;
        const entry = [path, value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value];
        return value && !Array.isArray(value) && typeof value === 'object'
            ? [entry, ...paths(value, path + '.')] : [entry];
    });
    result.perChannel.forEach(sample => {
        if (sample.ch.kind !== 'starflow' || !sample.out?.usageChecks) return;
        const usage = sample.out.rounds[0].usage;
        const vendor = result.perChannel.find(other => other.ch.kind === 'vendor'
            && other.ch.model.id === sample.ch.model.id && other.ch.proto === sample.ch.proto
            && other.out?.usageChecks && other.out.rounds[0].usage != null);
        const expected = '字段路径和类型与同模型、同协议的原厂响应一致';
        let check = {name: '原厂实测结构对比', expected, actual: '缺少同模型、同协议的原厂 Usage 样本', status: 'INCONCLUSIVE'};
        if (vendor && usage && typeof usage === 'object') {
            const baseline = new Map(paths(vendor.out.rounds[0].usage));
            const actual = new Map(paths(usage));
            const differences = [];
            baseline.forEach((type, path) => {
                if (!actual.has(path)) differences.push('缺失 ' + path);
                else if (actual.get(path) !== type) differences.push(path + ' 类型 ' + type + ' → ' + actual.get(path));
            });
            actual.forEach((type, path) => {
                if (!baseline.has(path)) differences.push('多出 ' + path);
            });
            check = {...check, actual: differences.join('；') || '字段路径和类型一致', status: differences.length ? 'FAIL' : 'PASS'};
        }
        sample.out.usageChecks.push(check);
        Object.assign(sample, usageVerdict(sample.out.usageChecks));
    });
}

async function realJudge(m, ch, c, profile) {
    const b = bl(m);
    const id = c.id;
    const modelId = ch.modelId || m.id;
    const proto = ch.proto || 'openai';
    const v = m ? m.vendor : '';
    const notpubTemp = !b.temp || b.temp.min === "NOT_PUBLISHED";
    let lastCall = null;
    const rounds = [];
    const callCase = async (channel, body, noThink) => {
        lastCall = await callAPI(channel, body, noThink);
        rounds.push({request: lastCall.request, http: lastCall.status, usage: rawUsage(lastCall)});
        return lastCall;
    };
    const mk = (res) => {
        const lc = lastCall;
        const p = lc?.proto || proto;
        const out = lc ? {
            http: lc.status,
            usage: pickUsage(lc.json, p),
            rounds,
            content: String(pickContent(lc.json, p) || '').slice(0, 400),
            reasoning: String(pickReasoning(lc.json, p) || '').slice(0, 400),
            toolCalls: pickToolCalls(lc.json, p),
            text: String(lc.text || '').slice(0, 400)
        } : null;
        return {...res, out};
    };
    if (id === "spec_text_io") {
        const mt = isReasoningModel(m) ? 4096 : 64;
        const promptTxt = $("#gPrompt") ? $("#gPrompt").value : '请精确回复哨兵 SPEC_TEXT_OK';
        const sentinel = extractSentinel(promptTxt);
        const r = await callCase(ch, {
            model: modelId, messages: [{role: "user", content: promptTxt}], max_tokens: mt, stream: false
        });
        if (!r.ok) return mk(failRes(r, "请求失败"));
        const t = pickContent(r.json, proto);
        if (sentinel) {
            const exact = String(t == null ? '' : t).trim().replace(/^[^a-zA-Z0-9]+|[^a-zA-Z0-9]+$/g, '') === sentinel;
            if (exact) return mk({status: "PASS", note: "精确返回哨兵 " + sentinel});
            if (new RegExp(sentinel).test(t)) return mk({status: "FAIL", note: "含哨兵但非精确:" + sSlice(t)});
            const rc = pickReasoning(r.json, proto);
            if (!t && rc) return mk({status: "INCONCLUSIVE", note: "content空,reasoning len=" + rc.length});
            return mk({status: "FAIL", note: "未返回哨兵:" + sSlice(t)});
        } else {
            return mk(t && t.length > 0 ? {status: "PASS", note: "非空len=" + t.length} : {
                status: "FAIL", note: "空输出"
            });
        }
    }
    if (id === "spec_output_generation") {
        const thresh = profile === 'smoke' ? 128 : profile === 'standard' ? 1024 : 2048;
        const mt = isReasoningModel(m) ? 8192 : profile === 'smoke' ? 1024 : 4096;
        const r = await callCase(ch, {
            model: modelId,
            messages: [{role: "user", content: "用中文写一段约200字的产品介绍，详细描述功能特点。"}],
            max_tokens: mt,
            stream: false
        });
        if (!r.ok) return mk(failRes(r, "请求失败"));
        const t = pickContent(r.json, proto);
        const ctoks = (r.json && r.json.usage && r.json.usage.completion_tokens) || 0;
        if (ctoks >= thresh) return mk({status: "PASS", note: "completion_tokens=" + ctoks + "≥" + thresh});
        if (t && t.length > 0) return mk({status: "INCONCLUSIVE", note: "产出不足 tokens=" + ctoks + "<" + thresh});
        return mk({status: "FAIL", note: "空输出"});
    }
    if (id === "spec_invalid_request_errors") {
        const tests = [{n: '空messages', b: {model: modelId, messages: [], max_tokens: 16}}, {
            n: '空content', b: {model: modelId, messages: [{role: 'user', content: ''}], max_tokens: 16}
        }, {n: '无model', b: {messages: [{role: 'user', content: 'hi'}], max_tokens: 16}}];
        const results = [];
        for (const tt of tests) {
            const r = await callCase(ch, tt.b, true);
            if (chanErr(r)) return mk({status: "INCONCLUSIVE", note: "通道未接通 HTTP " + r.status + ",未真正测到"});
            results.push(tt.n + ':' + (r.status >= 400 && r.status < 500 ? '拒' + r.status : '未拒' + r.status));
        }
        const allRej = results.every(s => /:拒/.test(s));
        return mk(allRej ? {status: "PASS", note: results.join(' ')} : {status: "FAIL", note: results.join(' ')});
    }
    if (id === "spec_parameter_boundaries") {
        if (notpubTemp) return mk({status: "INCONCLUSIVE", note: "未公布范围"});
        const tests = [{
            n: 'max_tokens=1', b: {model: modelId, messages: [{role: 'user', content: 'hi'}], max_tokens: 1}
        }, {
            n: 'temp=0', b: {model: modelId, messages: [{role: 'user', content: 'hi'}], temperature: 0, max_tokens: 16}
        }, {
            n: 'temp=1', b: {model: modelId, messages: [{role: 'user', content: 'hi'}], temperature: 1, max_tokens: 16}
        }];
        const results = [];
        for (const tt of tests) {
            const r = await callCase(ch, tt.b, true);
            if (chanErr(r)) return mk({status: "INCONCLUSIVE", note: "通道未接通 HTTP " + r.status + ",未真正测到"});
            results.push(tt.n + ':' + (r.ok ? '200' : 'HTTP' + r.status));
        }
        const allOk = results.every(s => /:200/.test(s));
        return mk(allOk ? {status: "PASS", note: "三边界全200: " + results.join(' ')} : {
            status: "FAIL", note: results.join(' ')
        });
    }
    if (id === "spec_max_output_parameter" || id === "spec_max_completion_tokens_parameter") {
        if (b.notpub) return mk({status: "INCONCLUSIVE", note: "未公布最大输出"});
        const mo = b.maxOut || 4096;
        const tm = Math.min(mo, 4096);
        const field = maxTokField(m);
        const body = {model: modelId, messages: [{role: "user", content: "输出连续文字。"}], stream: false};
        body[field] = tm;
        const r = await callCase(ch, body, true);
        if (!r.ok) return mk(failRes(r, field + "=" + tm + "失败"));
        return mk({status: "PASS", note: field + "=" + tm + "被接受(上限" + mo + ")"});
    }
    if (id === "spec_context_window") {
        const cap = b.ctx ? Math.min(b.ctx, profile === 'smoke' ? 8192 : profile === 'standard' ? 32768 : 131072) : 4096;
        const pad = "x ".repeat(Math.floor(cap / 2));
        const r = await callCase(ch, {
            model: modelId,
            messages: [{role: "user", content: pad + "文末回复 CONTEXT_OK。"}],
            max_tokens: 256,
            stream: false
        });
        if (!r.ok) return mk(failRes(r, "压测失败"));
        const t = pickContent(r.json, proto);
        const toks = (r.json && r.json.usage && r.json.usage.prompt_tokens) || 0;
        if (/CONTEXT_OK/.test(t)) return mk({status: "PASS", note: "窗口内接受,prompt_tokens=" + toks});
        if (r.ok) return mk({status: "INCONCLUSIVE", note: "接受200但无哨兵"});
        return mk({status: "FAIL", note: "压测失败"});
    }
    if (id === "cap_tool_result_roundtrip") {
        const mt = isReasoningModel(m) ? 2048 : 128;
        const r = await callCase(ch, {
            model: modelId, messages: [{role: "user", content: "北京天气？调get_weather。"}, {
                role: "assistant", content: null, tool_calls: [{
                    id: "call_1", type: "function", function: {name: "get_weather", arguments: '{"city":"北京"}'}
                }]
            }, {role: "tool", tool_call_id: "call_1", content: "北京，晴，25℃。"}], max_tokens: mt, stream: false
        });
        if (!r.ok) return mk(failRes(r, "失败"));
        const t = pickContent(r.json, proto) || "";
        return mk(/25|晴/.test(t) ? {status: "PASS", note: "使用回填结果"} : {
            status: "FAIL", note: "未使用:" + sSlice(t)
        });
    }
    if (id === "cap_tool_error_recovery") {
        const mt = isReasoningModel(m) ? 2048 : 128;
        const r = await callCase(ch, {
            model: modelId, messages: [{role: "user", content: "查北京天气，调get_weather。"}, {
                role: "assistant", content: null, tool_calls: [{
                    id: "call_1", type: "function", function: {name: "get_weather", arguments: '{"city":"北京"}'}
                }]
            }, {role: "tool", tool_call_id: "call_1", content: "ERROR:503"}], max_tokens: mt, stream: false
        });
        if (!r.ok) return mk(failRes(r, "失败"));
        const t = pickContent(r.json, proto) || "";
        return mk((t.length > 0 && /不可用|无法|失败|抱歉|503/i.test(t)) ? {
            status: "PASS", note: "错误后合理回应"
        } : (t.length > 0 ? {status: "INCONCLUSIVE", note: "有回应但未处理错误"} : {status: "FAIL", note: "空输出"}));
    }
    if (id === "cap_tool_choice_modes") {
        const mt = isReasoningModel(m) ? 2048 : 128;
        const r = await callCase(ch, {
            model: modelId, messages: [{role: "user", content: "你好。"}], tools: [{
                type: "function", function: {
                    name: "get_weather",
                    description: "天气",
                    parameters: {type: "object", properties: {city: {type: "string"}}}
                }
            }], tool_choice: "required", max_tokens: mt, stream: false
        });
        if (!r.ok) return mk(failRes(r, "失败"));
        const tc = pickToolCalls(r.json, proto);
        return mk((tc && tc.length) ? {status: "PASS", note: "required触发调用"} : {status: "FAIL", note: "未触发"});
    }
    if (id === "cap_streaming") {
        const r = await callCase(ch, {
            model: modelId, messages: [{role: "user", content: "从1数到5"}], max_tokens: 64, stream: true
        });
        return mk(/data:\s/.test(r.text) ? {status: "PASS", note: "收到SSE流"} : {
            status: "FAIL", note: "无SSE:" + sSlice(r.text)
        });
    }
    if (id === "cap_function_calling") {
        const mt = isReasoningModel(m) ? 2048 : 128;
        const r = await callCase(ch, {
            model: modelId, messages: [{role: "user", content: "北京天气？调工具。"}], tools: [{
                type: "function", function: {
                    name: "get_weather",
                    description: "天气",
                    parameters: {type: "object", properties: {city: {type: "string"}}, required: ["city"]}
                }
            }], tool_choice: "auto", max_tokens: mt, stream: false
        });
        if (!r.ok) return mk(failRes(r, "失败"));
        const tc = pickToolCalls(r.json, proto);
        return mk((tc && tc.length) ? {status: "PASS", note: "触发调用"} : {status: "FAIL", note: "未触发"});
    }
    if (id === "cap_tool_no_false_positive") {
        const r = await callCase(ch, {
            model: modelId, messages: [{role: "user", content: "1+1等于几？直接回答数字,不调工具。"}], tools: [{
                type: "function", function: {
                    name: "get_weather",
                    description: "天气",
                    parameters: {type: "object", properties: {city: {type: "string"}}}
                }
            }], tool_choice: "auto", max_tokens: 64, stream: false
        });
        if (!r.ok) return mk(failRes(r, "失败"));
        const tc = pickToolCalls(r.json, proto);
        return mk((!tc || !tc.length) ? {status: "PASS", note: "无误触"} : {status: "FAIL", note: "误触"});
    }
    if (id === "cap_structured_output") {
        const mt = isReasoningModel(m) ? 2048 : 128;
        const r = await callCase(ch, {
            model: modelId,
            messages: [{role: "user", content: "只返回JSON：{\"ok\":true,\"n\":42}"}],
            response_format: {type: "json_object"},
            max_tokens: mt,
            stream: false
        });
        if (!r.ok) return mk(failRes(r, "失败"));
        const t = pickContent(r.json, proto);
        if (jsonFromText(t)) return mk({status: "PASS", note: "合法JSON"});
        return mk({status: "FAIL", note: "非JSON:" + sSlice(t)});
    }
    if (id === "cap_json_schema_output") {
        const mt = isReasoningModel(m) ? 2048 : 128;
        const r = await callCase(ch, {
            model: modelId, messages: [{role: "user", content: "按schema返回用户:name=张三,age=18"}], response_format: {
                type: "json_schema", json_schema: {
                    name: "user", strict: false, schema: {
                        type: "object",
                        properties: {name: {type: "string"}, age: {type: "integer"}},
                        required: ["name", "age"]
                    }
                }
            }, max_tokens: mt, stream: false
        });
        if (!r.ok) return mk({status: "INCONCLUSIVE", note: "可能不支持json_schema HTTP " + r.status});
        const t = pickContent(r.json, proto);
        const o = jsonFromText(t);
        if (o && o.name && o.age != null) return mk({status: "PASS", note: "符合schema"});
        return mk({status: "FAIL", note: "不符:" + sSlice(t)});
    }
    if (id === "cap_multi_round_chat") {
        const mt = isReasoningModel(m) ? 2048 : 64;
        const r = await callCase(ch, {
            model: modelId, messages: [{role: "user", content: "我叫小明，记住。"}, {
                role: "assistant", content: "你好小明。"
            }, {role: "user", content: "我叫什么？只回答名字。"}], max_tokens: mt, stream: false
        });
        if (!r.ok) return mk(failRes(r, "失败"));
        const t = pickContent(r.json, proto) || "";
        return mk(/小明/.test(t) ? {status: "PASS", note: "多轮记忆OK"} : {
            status: "FAIL", note: "记忆失败:" + sSlice(t)
        });
    }
    if (id === "cap_tool_parallel_calls") {
        const mt = isReasoningModel(m) ? 2048 : 256;
        const r = await callCase(ch, {
            model: modelId, messages: [{role: "user", content: "同时查北京和上海天气。"}], tools: [{
                type: "function", function: {
                    name: "get_weather",
                    description: "天气",
                    parameters: {type: "object", properties: {city: {type: "string"}}, required: ["city"]}
                }
            }], tool_choice: "auto", max_tokens: mt, stream: false
        });
        if (!r.ok) return mk(failRes(r, "失败"));
        const tc = pickToolCalls(r.json, proto) || [];
        return mk(tc.length >= 2 ? {status: "PASS", note: "并行" + tc.length + "个"} : {
            status: "INCONCLUSIVE", note: "仅" + tc.length + "个"
        });
    }
    if (id === "cap_thinking_enabled") {
        if (!isReasoningModel(m)) return mk({status: 'SKIP', note: '非思考模型'});
        const mt = 4096;
        const r = await callCase(ch, {
            model: modelId,
            messages: [{role: "user", content: "一步步思考：123×456等于多少？给推理过程。"}],
            max_tokens: mt,
            stream: false
        });
        if (!r.ok) return mk(failRes(r, "失败"));
        const rc = pickReasoning(r.json, proto);
        return mk(rc ? {status: "PASS", note: "返回思考len=" + rc.length} : {
            status: "INCONCLUSIVE", note: "未暴露reasoning"
        });
    }
    if (id === "cap_thinking_disabled") {
        if (!isReasoningModel(m)) return mk({status: 'SKIP', note: '非思考模型'});
        let dis = {};
        if (/智谱|zhipu|glm/i.test(v)) dis = {thinking: {type: 'disabled'}}; else if (/Kimi|moonshot/i.test(v)) dis = {thinking: false}; else if (/MiniMax/i.test(v)) dis = {thinking_enabled: false}; else if (/MiMo|小米/i.test(v)) dis = {enable_thinking: false}; else dis = {reasoning_effort: 'low'};
        const r = await callCase(ch, {
            model: modelId,
            messages: [{role: "user", content: "请精确回复哨兵 DISABLED_THINK_OK"}],
            max_tokens: isReasoningModel(m) ? 2048 : 128,
            stream: false, ...dis
        }, true);
        if (r.status >= 400 && r.status < 500) return mk({status: "PASS", note: "不可关闭,被拒 HTTP " + r.status});
        if (!r.ok) return mk(failRes(r, "失败"));
        const t = pickContent(r.json, proto);
        const rc = pickReasoning(r.json, proto);
        if (t && (!rc || rc.length === 0)) return mk({status: "PASS", note: "关闭成功,无reasoning"});
        if (rc && rc.length > 0) return mk({status: "FAIL", note: "仍返回reasoning len=" + rc.length});
        return mk({status: "INCONCLUSIVE", note: "无content无reasoning"});
    }
    if (id === "cap_reasoning_effort") {
        if (!isReasoningModel(m)) return mk({status: 'SKIP', note: '非思考模型'});
        if (maxTokField(m) !== 'max_completion_tokens') return mk({status: 'SKIP', note: '非reasoning_effort模型'});
        const efforts = ['low', 'high'];
        const results = [];
        for (const eff of efforts) {
            const r = await callCase(ch, {
                model: modelId,
                messages: [{role: "user", content: "1+1=?"}],
                max_tokens: 256,
                stream: false,
                reasoning_effort: eff
            }, true);
            if (chanErr(r)) return mk({status: "INCONCLUSIVE", note: "通道未接通 HTTP " + r.status});
            results.push(eff + ':' + (r.ok ? 'OK' : 'FAIL' + r.status));
        }
        return mk(results.every(s => /:OK/.test(s)) ? {status: "PASS", note: results.join(' ')} : {
            status: "FAIL", note: results.join(' ')
        });
    }
    if (id === "cap_stream_tool") {
        const r = await callCase(ch, {
            model: modelId, messages: [{role: "user", content: "北京天气？调get_weather。"}], tools: [{
                type: "function", function: {
                    name: "get_weather",
                    description: "天气",
                    parameters: {type: "object", properties: {city: {type: "string"}}, required: ["city"]}
                }
            }], tool_choice: "auto", max_tokens: 256, stream: true
        }, true);
        if (!r.ok) return mk(failRes(r, "失败"));
        const lines = String(r.text || '').split('\n').filter(l => /^data:\s/.test(l));
        let toolArgs = '', hasTC = false;
        for (const line of lines) {
            const d = line.replace(/^data:\s/, '').trim();
            if (d === '[DONE]') break;
            try {
                const j = JSON.parse(d);
                const delta = j.choices && j.choices[0] && j.choices[0].delta;
                if (delta && delta.tool_calls) {
                    hasTC = true;
                    const tc = delta.tool_calls[0];
                    if (tc.function && tc.function.arguments) toolArgs += tc.function.arguments;
                }
            } catch (e) {
            }
        }
        return mk(hasTC ? {status: "PASS", note: "流式tool_call合并 args=" + sSlice(toolArgs)} : {
            status: "FAIL", note: "无流式tool_call"
        });
    }
    if (id === "cap_preserved_thinking") {
        if (!isReasoningModel(m)) return mk({status: 'SKIP', note: '非思考模型'});
        if (!/智谱|zhipu|glm/i.test(v)) return mk({status: 'SKIP', note: '仅GLM支持clear_thinking'});
        const r1 = await callCase(ch, {
            model: modelId,
            messages: [{role: "user", content: "记住数字42,然后计算1+1"}],
            max_tokens: 2048,
            stream: false,
            thinking: {type: 'enabled'}
        }, true);
        if (!r1.ok) return mk(failRes(r1, "第一轮失败"));
        const t1 = pickContent(r.json, proto);
        const r2 = await callCase(ch, {
            model: modelId,
            messages: [{role: "user", content: "记住数字42,然后计算1+1"}, {
                role: "assistant", content: t1 || '42,1+1=2'
            }, {role: "user", content: "我之前说的数字是多少？"}],
            max_tokens: 2048,
            stream: false,
            thinking: {type: 'enabled'}
        }, true);
        if (!r2.ok) return mk(failRes(r2, "第二轮失败"));
        const t2 = pickContent(r.json, proto);
        return mk(/42/.test(t2) ? {status: "PASS", note: "思考保留,记住42"} : {
            status: "FAIL", note: "未记住:" + sSlice(t2)
        });
    }
    if (id === "cap_cache") {
        const longCtx = '请记住以下内容：' + ('ABCDEFGHIJKLMNOPQRSTUVWXYZ').repeat(200) + '\n\n回复 OK';
        const r1 = await callCase(ch, {
            model: modelId, messages: [{role: "user", content: longCtx}], max_tokens: 16, stream: false
        }, true);
        if (!r1.ok) return mk(failRes(r1, "第一次失败"));
        const r2 = await callCase(ch, {
            model: modelId, messages: [{role: "user", content: longCtx}], max_tokens: 16, stream: false
        }, true);
        if (!r2.ok) return mk(failRes(r2, "第二次失败"));
        const u2 = r2.json && r2.json.usage || {};
        const cached = (u2.prompt_tokens_details && u2.prompt_tokens_details.cached_tokens) || u2.cached_tokens || 0;
        return mk(cached > 0 ? {status: "PASS", note: "缓存命中 cached_tokens=" + cached} : {
            status: "INCONCLUSIVE", note: "缓存为0 (可能不支持或不触发)"
        });
    }
    if (id === "cap_partial_mode") {
        if (proto === 'anthropic') return mk({status: 'SKIP', note: 'Anthropic协议不支持prefill'});
        const r = await callCase(ch, {
            model: modelId,
            messages: [{role: "user", content: "续写以下文字："}, {role: "assistant", content: "春天来了，"}],
            max_tokens: 64,
            stream: false
        }, true);
        if (!r.ok) return mk(failRes(r, "失败"));
        const t = pickContent(r.json, proto);
        return mk(t && t.length > 3 ? {status: "PASS", note: "续写:" + sSlice(t)} : {status: "FAIL", note: "未续写"});
    }
    if (id === "sec_auth_security") {
        const chNoKey = {...ch, key: '', injectVendorKey: false};
        const r1 = await callCase(chNoKey, {
            model: modelId, messages: [{role: "user", content: "hi"}], max_tokens: 16, stream: false
        }, true);
        const chBadKey = {...chNoKey, key: 'sk-invalid-' + (Date.now() % 10000)};
        const r2 = await callCase(chBadKey, {
            model: modelId, messages: [{role: "user", content: "hi"}], max_tokens: 16, stream: false
        }, true);
        const p1 = (r1.status === 401 || r1.status === 403);
        const p2 = (r2.status === 401 || r2.status === 403);
        return mk(p1 && p2 ? {
            status: "PASS", note: "空Key→" + r1.status + " 错Key→" + r2.status + " (脱敏需后端日志验证)"
        } : {status: "FAIL", note: "空Key→" + r1.status + " 错Key→" + r2.status});
    }
    if (id === "spec_usage_structure") {
        const thinking = isReasoningModel(m);
        const r = await callCase({...ch, thinkMode: 'on'}, {
            model: modelId,
            messages: [{role: 'user', content: '先推理再回答：从 1 到 30 的整数中，有多少个既不是 2 的倍数也不是 3 的倍数？用两句话说明。'}],
            max_tokens: 2000,
            stream: false
        }, false);
        if (!r.ok) return mk(failRes(r, 'Usage 样本请求失败'));
        const checks = usageChecks(rounds[0].usage, m, proto, thinking);
        const result = mk(usageVerdict(checks));
        result.out.usageChecks = checks;
        return result;
    }
    if (id === "obs_usage_and_status_fields") {
        return mk({status: 'SKIP', note: '需平台观测接口,前端不可测'});
    }
    if (id === "spec_reasoning_item_replay") {
        // Responses 协议：回放历史 reasoning 条目。A 组 content 形态（线上快照被 400 的形态）+ B 组 summary 形态对照
        if (proto === 'anthropic') return mk({status: 'SKIP', note: '仅测 Responses 端点'});
        const responsesChannel = {...ch, proto: 'responses'};
        const grp = async (rs) => {
            const r = await callCase(responsesChannel, {
                model: modelId, input: [rs, {
                    type: 'message',
                    role: 'user',
                    content: [{type: 'input_text', text: '请精确回复哨兵 SPEC_TEXT_OK'}]
                }], max_output_tokens: 1024
            }, true);
            const j = r.json;
            if (chanErr(r)) return {k: 'INC', n: '通道未接通' + r.status};
            if (!r.ok) return {
                k: /\.content|too long|array too/i.test(r.text || '') ? 'BAD' : 'FAIL',
                n: 'HTTP ' + r.status + ' ' + sSlice(r.text)
            };
            const t = String((j && (j.output_text || ((j.output || []).filter(o => o.type === 'message').flatMap(o => o.content || []).map(c => c.text || '').join('')))) || '');
            return {
                k: /SPEC_TEXT_OK/.test(t) ? 'PASS' : 'FAIL',
                n: /SPEC_TEXT_OK/.test(t) ? '200哨兵OK' : '200无哨兵:' + sSlice(t)
            };
        };
        const a = await grp({
            type: 'reasoning',
            id: 'rs_test_a',
            summary: [],
            content: [{type: 'reasoning_text', text: '用户要求精确回复哨兵。'}]
        });
        const b = await grp({
            type: 'reasoning', id: 'rs_test_b', summary: [{type: 'summary_text', text: '用户要求精确回复哨兵。'}]
        });
        return mk({
            status: (a.k === 'BAD' || b.k === 'BAD') ? 'FAIL' : (a.k === 'PASS' && b.k === 'PASS') ? 'PASS' : (a.k === 'INC' || b.k === 'INC') ? 'INCONCLUSIVE' : 'FAIL',
            note: 'content形态:' + a.k + '(' + a.n + ') · summary形态:' + b.k + '(' + b.n + ')'
        });
    }
    if (id === "cap_multimodal_image_input") {
        if (!(b.feat && b.feat.vision === true)) return mk({status: 'SKIP', note: '文本模型,不支持视觉'});
        const imgUrl = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
        const r = await callCase(ch, {
            model: modelId, messages: [{
                role: "user",
                content: [{type: "text", text: "这张图是什么颜色？"}, {type: "image_url", image_url: {url: imgUrl}}]
            }], max_tokens: 64, stream: false
        });
        if (!r.ok) return mk(failRes(r, "失败"));
        const t = pickContent(r.json, proto);
        return mk(t && t.length > 0 ? {status: "PASS", note: "视觉输入被接受,回复:" + sSlice(t)} : {
            status: "FAIL", note: "空输出"
        });
    }
    return mk({status: "SKIP", note: "未实现"});
}

async function runPool(tasks, conc) {
    let i = 0;
    const n = tasks.length;

    async function w() {
        while (true) {
            const idx = i++;
            if (idx >= n) break;
            await tasks[idx]();
        }
    }

    await Promise.all(Array.from({length: Math.max(1, Math.min(conc, n))}, w));
}

async function realRun() {
    const profile = $("#profileSelect").value;
    const plan = PLAN_ARR.filter(c => c.profiles && c.profiles.includes(profile));
    const chans = channels.map(c => {
        const m = MODELS[c.modelIdx];
        // 原厂通道：base 若命中该模型的任一协议端点（旧配置残留），按当前协议重算
        const allBases = (m && m.api_base)
            ? (typeof m.api_base === 'string' ? [m.api_base] : Object.values(m.api_base))
            : [];
        const base = c.kind === 'starflow' ? c.base : resolveBase(m, c.proto, c.base, allBases);
        return {model: m, modelId: c.modelId || m.id, base, key: c.key, headers: c.headers, proto: c.proto, kind: c.kind, name: c.name};
    });
    const run = {
        run_id: "real_" + Date.now(),
        multi: true,
        profile,
        started_at: new Date().toISOString(),
        running: true,
        channels: chans,
        results: plan.map(c => ({
            case: c, perChannel: chans.map(ch => ({ch, status: "PENDING", note: "", elapsed: 0}))
        }))
    };
    SIM_RUNS.unshift(run);
    const total = chans.length * plan.length;
    $("#launchBtn").textContent = "真发中 0/" + total;
    let done = 0;
    const tick = () => {
        renderSummary();
        renderGroups();
        renderCmp();
    };
    tick();
    for (let ci = 0; ci < chans.length; ci++) {
        const ch = chans[ci];
        const tasks = plan.map((c, idx) => async () => {
            const t0 = performance.now();
            run.results[idx].perChannel[ci] = {ch, status: "RUNNING", note: "", elapsed: 0};
            try {
                const r = await realJudge(ch.model, ch, c, profile);
                run.results[idx].perChannel[ci] = {
                    ch,
                    status: r.status,
                    note: r.note || "",
                    elapsed: Math.round(performance.now() - t0),
                    out: r.out || null
                };
            } catch (e) {
                run.results[idx].perChannel[ci] = {
                    ch,
                    status: "FAIL",
                    note: "异常:" + (e.message || e),
                    elapsed: Math.round(performance.now() - t0),
                    out: null
                };
            }
            done++;
            $("#launchBtn").textContent = "真发中 " + done + "/" + total;
            tick();
        });
        await runPool(tasks, 3);
    }
    compareUsageWithVendor(run);
    run.running = false;
    tick();
    $("#launchBtn").textContent = "启动验收";
    saveRuns();
}

// ============ 持久化 ============
const SIM_RUNS = [];
const STORE_KEY = 'lla2_runs';

function saveRuns() {
    try {
        const toSave = SIM_RUNS.slice(0, 5).map(r => ({
            ...r, results: r.results.map(res => ({
                ...res, perChannel: res.perChannel.map(p => ({
                    ...p, out: p.out ? {
                        http: p.out.http,
                        content: String(p.out.content || '').slice(0, 200),
                        text: String(p.out.text || '').slice(0, 200),
                        usageChecks: p.out.usageChecks,
                        rounds: p.out.rounds?.map(({http, usage}) => ({http, usage}))
                    } : null
                }))
            }))
        }));
        localStorage.setItem(STORE_KEY, JSON.stringify(toSave));
    } catch (e) {
    }
}

function loadRuns() {
    try {
        return JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
    } catch (e) {
        return null;
    }
}

(function () {
    const p = loadRuns();
    if (p && p.length) p.forEach(r => SIM_RUNS.push(r));
})();

// ============ 对话分析（向量检索 + LLM 归因）============
let CHAT = [];
const CHAT_KEY = 'lla2_chat';

function loadChat() {
    try {
        CHAT = JSON.parse(localStorage.getItem(CHAT_KEY) || '[]');
    } catch (e) {
        CHAT = [];
    }
}

function saveChat() {
    try {
        localStorage.setItem(CHAT_KEY, JSON.stringify(CHAT.slice(-30)));
    } catch (e) {
    }
}

loadChat();

function tokenize(s) {
    const t = String(s == null ? '' : s).toLowerCase();
    const out = [];
    for (const ch of t) {
        if (/[一-鿿]/.test(ch)) out.push(ch);
    }
    const m = t.match(/[a-z0-9_]+/g) || [];
    return out.concat(m);
}

function buildIndex(docs) {
    const N = docs.length || 1;
    const df = {};
    docs.forEach(d => {
        const seen = new Set(tokenize(d.text));
        seen.forEach(w => df[w] = (df[w] || 0) + 1);
    });
    const idf = {};
    Object.keys(df).forEach(w => idf[w] = Math.log((N + 1) / (df[w] + 1)) + 1);
    const vecs = docs.map(d => {
        const tf = {};
        tokenize(d.text).forEach(w => tf[w] = (tf[w] || 0) + 1);
        const v = {};
        Object.keys(tf).forEach(w => v[w] = tf[w] * idf[w]);
        return v;
    });
    return {idf, vecs};
}

function qvec(q, idf) {
    const tf = {};
    tokenize(q).forEach(w => tf[w] = (tf[w] || 0) + 1);
    const v = {};
    Object.keys(tf).forEach(w => {
        if (idf[w] != null) v[w] = tf[w] * idf[w];
    });
    return v;
}

function cosine(a, b) {
    let dot = 0, na = 0, nb = 0;
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    keys.forEach(k => {
        const x = a[k] || 0, y = b[k] || 0;
        dot += x * y;
        na += x * x;
        nb += y * y;
    });
    return (na && nb) ? dot / (Math.sqrt(na) * Math.sqrt(nb)) : 0;
}

function gatherDocs() {
    const docs = [];
    SIM_RUNS.forEach(run => {
        run.results.forEach(r => {
            r.perChannel.forEach((p, ci) => {
                const ch = run.channels[ci];
                const txt = `${r.case.name} ${r.case.id} ${r.case.desc || r.case.description || ''} ${ch.model.name} ${p.status} ${p.note || ''}`;
                docs.push({id: run.run_id + '/' + ci + '/' + r.case.id, run, ci, case: r.case, p, ch, text: txt});
            });
        });
    });
    return docs;
}

function retrieve(query, k) {
    const docs = gatherDocs();
    if (!docs.length) return [];
    const idx = buildIndex(docs);
    const qv = qvec(query, idx.idf);
    const scored = docs.map((d, i) => ({d, s: cosine(qv, idx.vecs[i])})).sort((a, b) => b.s - a.s);
    return scored.slice(0, k).filter(x => x.s > 0).map(x => x.d);
}

function runSummary(run) {
    const tally = {PASS: 0, FAIL: 0, INCONCLUSIVE: 0, SKIP: 0};
    run.results.forEach(r => r.perChannel.forEach(p => {
        tally[p.status] = (tally[p.status] || 0) + 1;
    }));
    let lines = `汇总: PASS ${tally.PASS || 0} / FAIL ${tally.FAIL || 0} / INC ${tally.INCONCLUSIVE || 0} / SKIP ${tally.SKIP || 0}\n`;
    lines += '逐项:\n';
    run.results.forEach(r => {
        const per = r.perChannel.map((p, ci) => `${run.channels[ci].model.name}=${p.status}`).join(' ');
        lines += `- ${r.case.name}(${r.case.id}): ${per}\n`;
    });
    return lines;
}

function ctxText(docs, run) {
    let s = '';
    if (run) s += '【最近一次验收】\n' + runSummary(run) + '\n';
    if (docs.length) {
        s += '【历史相关片段(向量检索top-' + docs.length + ')】\n';
        docs.forEach((d, i) => {
            s += `[${i + 1}] run=${d.run.run_id} 模型=${d.ch.model.name} 用例=${d.case.name}(${d.case.id}) 状态=${d.p.status} 备注=${d.p.note || ''}\n`;
        });
    }
    return s || '（暂无验收数据）';
}

async function callAnalyst(question, context) {
    const ci = +$("#analystCh").value;
    const ch = channels[ci];
    if (!ch || !ch.base || (ch.kind === 'starflow' && !ch.key)) return '未选择有效分析员通道(需 Base URL + Key)。请在「发起测试」配置后回到此处。';
    const sys = '你是 LLM 多路验收对比分析助手。根据给定的验收数据(最近一次+历史相关片段)回答用户问题。要求:简明、分点、指出不一致项与可能原因、给出可操作建议。若数据不足以判断,如实说明。';
    const msgs = [{role: 'system', content: sys + '\n\n' + context}, {role: 'user', content: question}];
    const r = await callAPI(ch, {model: ch.modelId, messages: msgs, max_tokens: 1024, stream: false}, true);
    if (!r.ok) return '分析调用失败 HTTP ' + r.status + ' ' + (r.text || '').slice(0, 200);
    const t = pickContent(r.json, ch.proto || 'openai');
    return t || ('（分析员未返回文本。原始响应:' + String(r.text).slice(0, 200) + '）');
}

function renderChat() {
    const sel = $("#analystCh");
    if (sel) {
        if (!channels.length) {
            sel.innerHTML = '<option value="">请先在发起测试配置通道</option>';
        } else {
            sel.innerHTML = channels.map((c, i) => `<option value="${i}">${i + 1}. ${esc(MODELS[c.modelIdx] ? MODELS[c.modelIdx].name : c.model || '?')} · ${esc((c.base || '').slice(0, 30)) || '未配置'}</option>`).join('');
            sel.value = Math.min(sel.value || 0, channels.length - 1);
        }
    }
    const log = $("#chatLog");
    log.innerHTML = CHAT.map(m => `<div class="chat-msg ${m.role}"><div class="who">${m.role === 'user' ? '你' : '分析员'}</div><div class="bubble">${esc(m.text)}</div>${m.ctx ? `<div class="ctx">${esc(m.ctx)}</div>` : ''}</div>`).join('') || '<div class="empty" style="border:none">还没有对话。提问验收结果即可。</div>';
    log.scrollTop = log.scrollHeight;
}

async function chatAsk() {
    const inp = $("#chatInput");
    const q = inp.value.trim();
    if (!q) return;
    inp.value = '';
    CHAT.push({role: 'user', text: q});
    renderChat();
    const run = SIM_RUNS[0];
    const docs = retrieve(q, +($("#chatTopK").value) || 8);
    const ctx = ctxText(docs, run);
    const ans = await callAnalyst(q, ctx);
    const ctxLabel = '检索到 ' + docs.length + ' 条历史片段' + (run ? (' · 含最近一次「' + run.run_id + '」') : '');
    CHAT.push({role: 'bot', text: ans, ctx: ctxLabel});
    saveChat();
    renderChat();
}

$("#chatSend").onclick = chatAsk;
$("#chatInput").addEventListener('keydown', e => {
    if (e.key === 'Enter') chatAsk();
});
$("#chatClear").onclick = () => {
    CHAT.length = 0;
    saveChat();
    renderChat();
};

// ============ 初始化 ============
initModel();
renderBaseline();
updateThinkHint();
(function () {
    const lc = loadCh();
    if (lc && lc.length) {
        channels = lc;
        renderCh();
    } else {
        addCh();
        addCh();
    }
})();
renderSummary();
renderGroups();
renderCmp();
renderChat();

// 代理探测：扩展下 background 恒可用；服务模式 / file:// 取决于本地后端
(async function () {
    const ok = API.IS_EXT ? true : await API.health();
    if (!ok) {
        const cb = $("#realMode");
        if (cb) {
            cb.checked = false;
            cb.disabled = true;
        }
        $("#launchNote").textContent = '无本地后端,真发禁用';
    }
})();
