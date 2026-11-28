// EP2 Thermodynamics Study App — Integrated Gemini Physics Tutor
// Uses the Gemini Interactions API (v1) with streaming SSE & server-side state chaining (previous_interaction_id).
// Reads live problem/topic context directly from window.THERMO_TOPICS and window.ALL_QUESTIONS (unchanged source files).

(function () {
  const CFG_KEY = 'ep2_gemini_tutor_cfg_v1';
  const INTERACTIONS_URL = 'https://generativelanguage.googleapis.com/v1/interactions';

  const MODELS = [
    { id: 'gemini-4-hydrogen', label: 'Gemini 4 Hydrogen (Recommended · Fast & Balanced)' },
    { id: 'gemini-4-argon', label: 'Gemini 4 Argon (Efficient Reasoning)' },
    { id: 'gemini-4-neon', label: 'Gemini 4 Neon (Frontier Speed & Depth)' },
    { id: 'gemini-4-carbon', label: 'Gemini 4 Carbon (Deep Scientific Reasoning)' },
    { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash-Lite (Ultra-Fast / Low Cost)' }
  ];

  const QUICK_PROMPTS = [
    { label: '💡 Intuition', text: 'Explain the physical intuition behind this problem in plain English without skipping why the governing law applies.' },
    { label: '🔍 Guide Step 1', text: 'Walk me through Step 1 only and tell me what equation to set up next.' },
    { label: '🧮 Units & Traps', text: 'What unit conversions, sign conventions, or common exam traps should I watch out for in this problem?' },
    { label: '📝 Practice Variant', text: 'Give me a fresh practice variation of this exact problem with different numbers (hide the final answer until I try).' }
  ];

  let cfg = loadCfg();
  let isOpen = false;
  let showSettings = false;
  let attachContext = true;
  let proxyPresent = false;
  let proxyHasKey = false;
  let previousInteractionId = null;
  let lastInteractionModel = null;
  let isStreaming = false;
  let abortCtrl = null;
  let messages = []; // { role: 'user' | 'assistant' | 'error', text: string, meta?: string }

  function loadCfg() {
    try {
      const saved = JSON.parse(localStorage.getItem(CFG_KEY) || '{}');
      const validModel = MODELS.some(m => m.id === saved.model) ? saved.model : 'gemini-4-hydrogen';
      return {
        apiKey: saved.apiKey || '',
        model: validModel,
        socratic: saved.socratic !== undefined ? Boolean(saved.socratic) : true,
        useProxy: saved.useProxy !== undefined ? Boolean(saved.useProxy) : true
      };
    } catch {
      return { apiKey: '', model: 'gemini-4-hydrogen', socratic: true, useProxy: true };
    }
  }

  function saveCfg() {
    localStorage.setItem(CFG_KEY, JSON.stringify(cfg));
  }

  function stripHtml(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html || '';
    return (tmp.textContent || tmp.innerText || '').replace(/\s+/g, ' ').trim();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Extract balanced {...} argument starting at index `start` (pointing at '{')
  function readBraceGroup(str, start) {
    if (str[start] !== '{') return null;
    let depth = 0;
    for (let i = start; i < str.length; i++) {
      if (str[i] === '{') depth++;
      else if (str[i] === '}') {
        depth--;
        if (depth === 0) return { content: str.slice(start + 1, i), end: i + 1 };
      }
    }
    return null;
  }

  // Clean offline LaTeX-to-HTML math formatter so Gemini's $...$ / $$...$$ / \(...\) / \[...\] replies render crisply
  function formatLatexExpr(expr) {
    let s = String(expr || '').replace(/\s+/g, ' ').trim();
    // Unwrap formatting wrappers (balanced)
    s = s.replace(/\\(?:text|mathrm|mathbf|mathit|operatorname)\{([^{}]*)\}/g, '$1');
    // Balanced-brace \frac{num}{den} and \dfrac{num}{den} (supports arbitrary nesting like \frac{dQ_{rev}}{T})
    let guard = 0;
    while (/\\d?frac\s*\{/.test(s) && guard++ < 20) {
      const m = s.match(/\\d?frac\s*\{/);
      const open1 = m.index + m[0].length - 1;
      const g1 = readBraceGroup(s, open1);
      if (!g1) break;
      let next = g1.end;
      while (s[next] === ' ') next++;
      const g2 = readBraceGroup(s, next);
      if (!g2) break;
      const replacement = `<span class="gc-frac"><span class="gc-num">${formatLatexExpr(g1.content)}</span><span class="gc-den">${formatLatexExpr(g2.content)}</span></span>`;
      s = s.slice(0, m.index) + replacement + s.slice(g2.end);
    }
    // Balanced \sqrt{...}
    guard = 0;
    while (/\\sqrt\s*\{/.test(s) && guard++ < 20) {
      const m = s.match(/\\sqrt\s*\{/);
      const g = readBraceGroup(s, m.index + m[0].length - 1);
      if (!g) break;
      s = s.slice(0, m.index) + `√(${formatLatexExpr(g.content)})` + s.slice(g.end);
    }
    s = s.replace(/\\vec\{([^{}]+)\}/g, '$1&#8407;');
    s = s.replace(/\\dot\{([^{}]+)\}/g, '$1&#775;');
    // Degrees
    s = s.replace(/\^\{\\circ\}/g, '°').replace(/\^\\circ/g, '°').replace(/\\circ/g, '°');
    const sym = {
      '\\Delta': 'Δ', '\\delta': 'δ', '\\alpha': 'α', '\\beta': 'β', '\\gamma': 'γ',
      '\\Gamma': 'Γ', '\\eta': 'η', '\\rho': 'ρ', '\\pi': 'π', '\\theta': 'θ',
      '\\varphi': 'φ', '\\phi': 'φ', '\\sigma': 'σ', '\\varepsilon': 'ε', '\\epsilon': 'ε',
      '\\mu': 'μ', '\\omega': 'ω', '\\Omega': 'Ω', '\\Sigma': 'Σ', '\\lambda': 'λ',
      '\\int': '∫', '\\oint': '∮', '\\sum': 'Σ', '\\sqrt': '√', '\\infty': '∞',
      '\\partial': '∂', '\\nabla': '∇', '\\cdot': '·', '\\times': '×', '\\div': '÷',
      '\\pm': '±', '\\mp': '∓', '\\approx': '≈', '\\equiv': '≡', '\\neq': '≠', '\\ne': '≠',
      '\\le': '≤', '\\leq': '≤', '\\ge': '≥', '\\geq': '≥', '\\ll': '≪', '\\gg': '≫',
      '\\Rightarrow': '⇒', '\\implies': '⇒', '\\iff': '⇔', '\\leftrightarrow': '↔',
      '\\to': '→', '\\rightarrow': '→', '\\leftarrow': '←', '\\propto': '∝',
      '\\ln': 'ln', '\\log': 'log', '\\exp': 'exp', '\\sin': 'sin', '\\cos': 'cos',
      '\\tan': 'tan', '\\arctan': 'arctan', '\\arccos': 'arccos', '\\arcsin': 'arcsin',
      '\\left': '', '\\right': '', '\\,': ' ', '\\;': ' ', '\\:': ' ', '\\!': '',
      '\\quad': '  ', '\\qquad': '   ', '\\%': '%'
    };
    // Sort longest commands first so \implies matches before \in, \leq before \le, etc.
    for (const k of Object.keys(sym).sort((a, b) => b.length - a.length)) {
      s = s.split(k).join(sym[k]);
    }
    // Superscripts & subscripts (braced then single-token)
    s = s.replace(/\^\{([^{}]*)\}/g, '<sup>$1</sup>');
    s = s.replace(/_\{([^{}]*)\}/g, '<sub>$1</sub>');
    s = s.replace(/\^([0-9a-zA-Z*′'−-])/g, '<sup>$1</sup>');
    s = s.replace(/_([0-9a-zA-Z])/g, '<sub>$1</sub>');
    s = s.replace(/[{}]/g, '');
    return s;
  }

  // Safe Markdown + Math renderer (protects math & code via tokens before applying Markdown formatting)
  function renderMarkdown(md) {
    let text = escapeHtml(md || '');
    const tokens = [];
    const stash = (html) => {
      const key = `@@GCTOK${tokens.length}@@`;
      tokens.push(html);
      return key;
    };

    // 1. Protect fenced code blocks first
    text = text.replace(/```([\w-]*)\n([\s\S]*?)```/g, (_, _lang, code) =>
      stash(`<pre class="gc-pre"><code>${code.trim()}</code></pre>`)
    );
    // 2. Protect inline code
    text = text.replace(/`([^`\n]+)`/g, (_, code) =>
      stash(`<code class="gc-code">${code}</code>`)
    );
    // 3. Protect display math: $$...$$ and \[...\]
    text = text.replace(/\$\$([\s\S]*?)\$\$/g, (_, expr) =>
      stash(`<div class="gc-math-block">${formatLatexExpr(expr)}</div>`)
    );
    text = text.replace(/\\\[([\s\S]*?)\\\]/g, (_, expr) =>
      stash(`<div class="gc-math-block">${formatLatexExpr(expr)}</div>`)
    );
    // 4. Protect inline math: \(...\) and $...$ (supports gentle line-wrap inside an equation)
    text = text.replace(/\\\(([\s\S]*?)\\\)/g, (_, expr) =>
      stash(`<span class="gc-math">${formatLatexExpr(expr)}</span>`)
    );
    text = text.replace(/\$(?!\s)((?:[^$\\]|\\.)+?)(?<!\s)\$/g, (_, expr) =>
      stash(`<span class="gc-math">${formatLatexExpr(expr)}</span>`)
    );

    // 5. Block-level parsing (headings, bullet lists, numbered lists) BEFORE italic parsing
    const formatInline = (line) => {
      let s = line;
      s = s.replace(/\*\*\*([^*\n]+?)\*\*\*/g, '<strong><em>$1</em></strong>');
      s = s.replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>');
      // Italic *...* (must not have spaces right inside asterisks)
      s = s.replace(/(^|[^\w*])\*(?!\s)([^*\n]+?)(?<!\s)\*(?!\w)/g, '$1<em>$2</em>');
      return s;
    };

    const lines = text.split('\n');
    const out = [];
    let listTag = null;
    const closeList = () => { if (listTag) { out.push(`</${listTag}>`); listTag = null; } };

    for (const rawLine of lines) {
      const h3 = rawLine.match(/^###\s+(.+)$/);
      const h2 = rawLine.match(/^##\s+(.+)$/);
      const ul = rawLine.match(/^\s*[-*•]\s+(.+)$/);
      const ol = rawLine.match(/^\s*\d+[.)]\s+(.+)$/);
      if (h3) {
        closeList();
        out.push(`<div class="gc-h3">${formatInline(h3[1])}</div>`);
      } else if (h2) {
        closeList();
        out.push(`<div class="gc-h2">${formatInline(h2[1])}</div>`);
      } else if (ul) {
        if (listTag !== 'ul') { closeList(); out.push('<ul class="gc-ul">'); listTag = 'ul'; }
        out.push(`<li>${formatInline(ul[1])}</li>`);
      } else if (ol) {
        if (listTag !== 'ol') { closeList(); out.push('<ol class="gc-ol">'); listTag = 'ol'; }
        out.push(`<li>${formatInline(ol[1])}</li>`);
      } else {
        closeList();
        out.push(formatInline(rawLine));
      }
    }
    closeList();

    let html = out.join('\n').replace(/\n{2,}/g, '<br><br>').replace(/\n/g, '<br>');
    // Clean extra <br> around block/list elements
    html = html.replace(/(<br>)+(<(?:ul|ol|div|pre))/g, '$2');
    html = html.replace(/(<\/(?:ul|ol|div|pre)>)(<br>)+/g, '$1');
    html = html.replace(/(<(?:ul|ol)[^>]*>)(<br>)+/g, '$1');
    html = html.replace(/(<br>)+(<\/(?:ul|ol)>)/g, '$2');
    html = html.replace(/(<\/li>)(<br>)+(<li)/g, '$1$3');

    // 6. Restore protected math & code tokens
    for (let i = 0; i < tokens.length; i++) {
      html = html.split(`@@GCTOK${i}@@`).join(tokens[i]);
    }
    return html;
  }

  function buildSystemInstruction() {
    const ctx = typeof window.getStudyAppContext === 'function' ? window.getStudyAppContext() : null;
    const base = [
      'You are an expert Physics for Engineers 2 (EP2) Thermodynamics Tutor embedded inside the student\'s 105-problem worksheet study app.',
      'Course conventions scoured from the student\'s lecture notes (Week 9, Week 12, Week 13, lecture_note_cor.pdf, Sample Midterm Key):',
      '- Water/ice constants: c_w = 4.2 kJ/(kg·°C), c_i = 2.1 kJ/(kg·°C), L_f = 334 kJ/kg, L_v = 2250 kJ/kg.',
      '- Gas constants: R = 8.314 J/(mol·K), STP = 0 °C (273.15 K), 101.325 kPa (76 cmHg), g = 9.81 m/s².',
      '- Notation: Q* = Lm for latent heat; I.B. (isobaric), I.C. (isochoric), I.T. (isothermal); 1st Law Q = ΔU + W_by.',
      '- Monatomic cycles (WS3): f = 3, C_V = (3/2)R, C_p = (5/2)R, γ = 5/3; General Entropy Formula ΔS = (f/2)(p₁V₁/T₁) ln[(T_b/T_a)(V_b/V_a)^(2/f)].',
      cfg.socratic
        ? 'TEACHING STYLE (Socratic Mode ON): Guide the student step-by-step with clear intuition and nudges. Do NOT dump the final numerical answer unless the student explicitly asks for it or has already revealed the full guide.'
        : 'TEACHING STYLE (Direct Explainer Mode): Provide clear, concise, complete step-by-step derivations and verify units/limiting cases.',
      'Formatting: Keep responses concise, structured, and readable. Use clean Unicode math symbols (Δ, α, β, γ, η, ρ, π, √, ², ³, ⁻¹, ×, ·, ⇒) rather than raw LaTeX backslashes.'
    ];

    if (attachContext && ctx && ctx.question) {
      const q = ctx.question;
      const t = ctx.topic;
      base.push('\n--- CURRENTLY OPEN PROBLEM CONTEXT ---');
      base.push(`Worksheet/Number: ${q.ws} #${q.origNum} — ${q.title}`);
      if (t) base.push(`Topic: ${t.name} (Course Sources: ${t.sources})`);
      base.push(`Problem Statement: ${stripHtml(q.statement)}`);
      base.push(`Givens: ${(q.givens || []).join(' | ')}`);
      base.push(`Course Logic Key: ${q.logicKey}`);
      base.push(`Verified Steps:\n` + (q.steps || []).map((s, i) => `  ${i + 1}. ${s.label}: ${stripHtml(s.body)}`).join('\n'));
      base.push(`Verified Answer: ${stripHtml(q.answer)}`);
      base.push(`Verification / Notes: ${q.verify}`);
      base.push(`Student UI state: View=${ctx.view}, Steps currently revealed=${ctx.revealedSteps}/${(q.steps || []).length}.`);
    } else if (ctx && ctx.topic) {
      base.push(`\nCurrently browsing Topic: ${ctx.topic.name}. Key formulas: ${ctx.topic.formulas.map(f => `${f.label}: ${f.expr}`).join('; ')}.`);
    }

    return base.join('\n');
  }

  async function detectProxy() {
    if (window.location.protocol === 'file:') {
      proxyPresent = false;
      proxyHasKey = false;
      updateStatusUI();
      return;
    }
    try {
      const res = await fetch('/api/health', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        proxyPresent = Boolean(data && data.ok);
        proxyHasKey = Boolean(data && data.ok && data.has_server_key);
      }
    } catch {
      proxyPresent = false;
      proxyHasKey = false;
    }
    updateStatusUI();
  }

  function injectStyles() {
    const style = document.createElement('style');
    style.textContent = `
      .gc-fab {
        position: fixed; right: 22px; bottom: 22px; z-index: 60;
        display: inline-flex; align-items: center; gap: 8px;
        border: none; border-radius: 999px; padding: 12px 18px;
        background: linear-gradient(135deg, #2563eb, #7c3aed);
        color: #fff; font-weight: 700; font-size: 0.92rem; cursor: pointer;
        box-shadow: 0 10px 26px rgba(37, 99, 235, 0.35);
        transition: transform 0.16s ease, box-shadow 0.16s ease;
      }
      .gc-fab:hover { transform: translateY(-2px); box-shadow: 0 14px 30px rgba(124, 58, 237, 0.42); }
      .gc-drawer {
        position: fixed; top: 0; right: 0; bottom: 0; width: min(420px, 100vw); z-index: 70;
        background: #ffffff; border-left: 1px solid #e2e8f0;
        box-shadow: -12px 0 36px rgba(15, 23, 42, 0.14);
        display: flex; flex-direction: column;
        transform: translateX(100%); transition: transform 0.22s cubic-bezier(.22,1,.36,1);
      }
      .gc-drawer.open { transform: translateX(0); }
      @media (min-width: 1120px) {
        body { transition: padding-right 0.22s cubic-bezier(.22,1,.36,1); }
        body.gc-open { padding-right: 420px; }
      }
      .gc-head {
        padding: 13px 16px; border-bottom: 1px solid #e2e8f0;
        display: flex; align-items: center; justify-content: space-between; gap: 8px;
        background: linear-gradient(135deg, #eff6ff, #f5f3ff);
      }
      .gc-head-title { display: flex; align-items: center; gap: 9px; }
      .gc-head-badge {
        width: 30px; height: 30px; border-radius: 9px;
        background: linear-gradient(135deg, #2563eb, #7c3aed); color: #fff;
        display: grid; place-items: center; font-weight: 800; font-size: 0.9rem;
      }
      .gc-head h3 { margin: 0; font-size: 0.98rem; color: #0f172a; }
      .gc-head small { display: block; font-size: 0.74rem; color: #475569; }
      .gc-icon-btn {
        border: 1px solid #cbd5e1; background: #fff; color: #334155;
        border-radius: 8px; padding: 5px 9px; font-size: 0.78rem; font-weight: 600; cursor: pointer;
      }
      .gc-icon-btn:hover { background: #f1f5f9; }
      .gc-ctx-bar {
        padding: 8px 14px; background: #f8fafc; border-bottom: 1px solid #e2e8f0;
        display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 0.78rem; color: #334155;
      }
      .gc-ctx-bar label { display: flex; align-items: center; gap: 6px; cursor: pointer; min-width: 0; }
      .gc-ctx-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; color: #1e40af; }
      .gc-settings {
        padding: 12px 14px; background: #fffbeb; border-bottom: 1px solid #fde68a;
        display: flex; flex-direction: column; gap: 9px; font-size: 0.82rem;
      }
      .gc-settings label { display: flex; flex-direction: column; gap: 4px; font-weight: 600; color: #78350f; }
      .gc-settings input, .gc-settings select {
        padding: 7px 10px; border: 1px solid #d97706; border-radius: 8px; font-size: 0.84rem; background: #fff;
      }
      .gc-settings-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
      .gc-quick {
        padding: 8px 12px; border-bottom: 1px solid #e2e8f0;
        display: flex; flex-wrap: wrap; gap: 6px; background: #fff;
      }
      .gc-chip {
        border: 1px solid #dbeafe; background: #eff6ff; color: #1d4ed8;
        border-radius: 999px; padding: 4px 10px; font-size: 0.75rem; font-weight: 600; cursor: pointer;
      }
      .gc-chip:hover { background: #dbeafe; }
      .gc-msgs {
        flex: 1; overflow-y: auto; padding: 14px; display: flex; flex-direction: column; gap: 10px;
        background: #f8fafc;
      }
      .gc-msg {
        max-width: 92%; padding: 10px 13px; border-radius: 12px; font-size: 0.88rem; line-height: 1.52;
        word-wrap: break-word;
      }
      .gc-msg.user {
        align-self: flex-end; background: #2563eb; color: #fff; border-bottom-right-radius: 4px;
      }
      .gc-msg.assistant {
        align-self: flex-start; background: #fff; color: #0f172a;
        border: 1px solid #e2e8f0; border-bottom-left-radius: 4px;
      }
      .gc-msg.error {
        align-self: stretch; background: #fef2f2; color: #991b1b; border: 1px solid #fecaca;
      }
      .gc-meta { font-size: 0.7rem; color: #64748b; margin-top: 6px; }
      .gc-code { background: #f1f5f9; padding: 1px 5px; border-radius: 5px; font-family: ui-monospace, monospace; font-size: 0.84em; }
      .gc-math { font-family: 'Cambria Math', 'Times New Roman', Georgia, serif; font-size: 1.04em; color: #0f172a; }
      .gc-math-block { font-family: 'Cambria Math', 'Times New Roman', Georgia, serif; font-size: 1.06em; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 8px 12px; margin: 7px 0; text-align: center; color: #0f172a; overflow-x: auto; }
      .gc-frac { display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; margin: 0 3px; font-size: 0.9em; line-height: 1.1; }
      .gc-num { border-bottom: 1px solid currentColor; padding: 0 3px 1px; }
      .gc-den { padding: 1px 3px 0; }
      .gc-pre { background: #0f172a; color: #e2e8f0; padding: 9px 11px; border-radius: 8px; overflow-x: auto; font-size: 0.8rem; margin: 6px 0; }
      .gc-h2 { font-weight: 700; font-size: 0.96rem; margin: 6px 0 3px; color: #0f172a; }
      .gc-h3 { font-weight: 700; font-size: 0.9rem; margin: 5px 0 2px; color: #1e40af; }
      .gc-ul, .gc-ol { margin: 5px 0 5px 19px; padding: 0; }
      .gc-ul li, .gc-ol li { margin-bottom: 3px; }
      .gc-empty {
        text-align: center; color: #64748b; font-size: 0.84rem; padding: 24px 12px;
      }
      .gc-input-bar {
        padding: 10px 12px; border-top: 1px solid #e2e8f0; background: #fff;
        display: flex; gap: 8px; align-items: flex-end;
      }
      .gc-input-bar textarea {
        flex: 1; resize: none; min-height: 40px; max-height: 110px; overflow-y: auto;
        border: 1px solid #cbd5e1; border-radius: 10px; padding: 9px 11px;
        font-family: inherit; font-size: 0.88rem; line-height: 1.35; outline: none;
      }
      .gc-input-bar textarea:focus { border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37,99,235,0.12); }
      .gc-send {
        border: none; border-radius: 10px; padding: 9px 14px;
        background: #2563eb; color: #fff; font-weight: 700; font-size: 0.86rem; cursor: pointer;
      }
      .gc-send:disabled { opacity: 0.55; cursor: default; }
      .gc-stop { background: #dc2626; }
      .gc-status-pill {
        font-size: 0.7rem; font-weight: 700; padding: 3px 8px; border-radius: 999px;
        background: #dcfce7; color: #166534; white-space: nowrap; flex-shrink: 0;
      }
      .gc-status-pill.warn { background: #fef3c7; color: #92400e; }
    `;
    document.head.appendChild(style);
  }

  function mountUI() {
    injectStyles();

    const fab = document.createElement('button');
    fab.id = 'gc-fab';
    fab.className = 'gc-fab';
    fab.innerHTML = '<span>✨ Ask Gemini Tutor</span>';
    fab.onclick = () => toggleDrawer(true);
    document.body.appendChild(fab);

    const drawer = document.createElement('aside');
    drawer.id = 'gc-drawer';
    drawer.className = 'gc-drawer';
    drawer.setAttribute('aria-label', 'Gemini Physics Tutor');
    drawer.innerHTML = `
      <div class="gc-head">
        <div class="gc-head-title">
          <div class="gc-head-badge">✨</div>
          <div>
            <h3>Gemini Physics Tutor</h3>
            <small id="gc-model-sub">gemini-4-hydrogen · Interactions API v1</small>
          </div>
        </div>
        <div style="display:flex;gap:5px;align-items:center;">
          <button class="gc-icon-btn" id="gc-btn-new" title="Start a fresh conversation">New</button>
          <button class="gc-icon-btn" id="gc-btn-cfg" title="API Key & Model Settings">⚙</button>
          <button class="gc-icon-btn" id="gc-btn-close" title="Close drawer">✕</button>
        </div>
      </div>

      <div class="gc-ctx-bar">
        <label title="Automatically send the currently open worksheet problem, givens, and course logic as context">
          <input type="checkbox" id="gc-ctx-chk" checked />
          <span>Context:</span>
          <span class="gc-ctx-name" id="gc-ctx-name">WS1 #755</span>
        </label>
        <span id="gc-status-pill" class="gc-status-pill warn">API Key Needed</span>
      </div>

      <div id="gc-settings" class="gc-settings hidden">
        <label>
          Gemini API Key (stored locally in your browser only)
          <input type="password" id="gc-api-key" placeholder="AIza..." autocomplete="off" />
        </label>
        <label>
          Gemini Model
          <select id="gc-model-sel">
            ${MODELS.map(m => `<option value="${m.id}">${m.label}</option>`).join('')}
          </select>
        </label>
        <div class="gc-settings-row">
          <label style="flex-direction:row;align-items:center;gap:6px;cursor:pointer;font-weight:600;">
            <input type="checkbox" id="gc-socratic-chk" />
            Socratic Tutor Mode (hint before spoiling)
          </label>
          <button class="gc-icon-btn" id="gc-save-cfg" style="background:#2563eb;color:#fff;border-color:#2563eb;">Save</button>
        </div>
        <div style="font-size:0.75rem;color:#78350f;">
          Get a free key in <strong>Google AI Studio</strong>, or run <code>python server.py</code> with <code>GEMINI_API_KEY</code> in your environment so no key is entered in the browser.
        </div>
      </div>

      <div class="gc-quick" id="gc-quick">
        ${QUICK_PROMPTS.map((p, i) => `<button class="gc-chip" data-idx="${i}">${p.label}</button>`).join('')}
      </div>

      <div class="gc-msgs" id="gc-msgs"></div>

      <div class="gc-input-bar">
        <textarea id="gc-input" rows="1" placeholder="Ask about this problem or any step..."></textarea>
        <button id="gc-send" class="gc-send">Send</button>
      </div>
    `;
    document.body.appendChild(drawer);

    // Wire events
    document.getElementById('gc-btn-close').onclick = () => toggleDrawer(false);
    document.getElementById('gc-btn-cfg').onclick = () => toggleSettings();
    document.getElementById('gc-btn-new').onclick = () => resetChat();
    document.getElementById('gc-ctx-chk').onchange = (e) => { attachContext = e.target.checked; };
    document.getElementById('gc-save-cfg').onclick = () => {
      cfg.apiKey = document.getElementById('gc-api-key').value.trim();
      cfg.model = document.getElementById('gc-model-sel').value;
      cfg.socratic = document.getElementById('gc-socratic-chk').checked;
      saveCfg();
      showSettings = false;
      document.getElementById('gc-settings').classList.add('hidden');
      updateStatusUI();
    };

    document.getElementById('gc-quick').addEventListener('click', (e) => {
      const btn = e.target.closest('.gc-chip');
      if (!btn || isStreaming) return;
      const p = QUICK_PROMPTS[Number(btn.dataset.idx)];
      if (p) sendMessage(p.text);
    });

    const inputEl = document.getElementById('gc-input');
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSendOrStop();
      }
    });
    document.getElementById('gc-send').onclick = handleSendOrStop;

    // Populate saved settings
    document.getElementById('gc-api-key').value = cfg.apiKey;
    document.getElementById('gc-model-sel').value = cfg.model;
    document.getElementById('gc-socratic-chk').checked = cfg.socratic;

    updateContextLabel();
    updateStatusUI();
    renderMessages();
    detectProxy();
  }

  function toggleDrawer(force) {
    isOpen = typeof force === 'boolean' ? force : !isOpen;
    document.getElementById('gc-drawer').classList.toggle('open', isOpen);
    document.body.classList.toggle('gc-open', isOpen);
    document.getElementById('gc-fab').style.display = isOpen ? 'none' : 'inline-flex';
    if (isOpen) {
      updateContextLabel();
      updateStatusUI();
      if (!cfg.apiKey && !proxyHasKey) {
        showSettings = true;
        document.getElementById('gc-settings').classList.remove('hidden');
      }
      setTimeout(() => document.getElementById('gc-input')?.focus(), 180);
    }
  }

  function toggleSettings() {
    showSettings = !showSettings;
    document.getElementById('gc-settings').classList.toggle('hidden', !showSettings);
  }

  function resetChat() {
    if (abortCtrl) abortCtrl.abort();
    isStreaming = false;
    previousInteractionId = null;
    lastInteractionModel = null;
    messages = [];
    renderMessages();
    updateSendButton();
  }

  function updateContextLabel() {
    const el = document.getElementById('gc-ctx-name');
    if (!el) return;
    const ctx = typeof window.getStudyAppContext === 'function' ? window.getStudyAppContext() : null;
    if (ctx && ctx.question) {
      el.textContent = `${ctx.question.ws} #${ctx.question.origNum} · ${ctx.question.title}`;
    } else if (ctx && ctx.topic) {
      el.textContent = ctx.topic.short;
    } else {
      el.textContent = 'General EP2 Thermodynamics';
    }
  }

  function updateStatusUI() {
    const sub = document.getElementById('gc-model-sub');
    const pill = document.getElementById('gc-status-pill');
    if (sub) sub.textContent = `${cfg.model} · ${cfg.socratic ? 'Socratic' : 'Direct'} · Interactions v1`;
    if (!pill) return;
    if (proxyHasKey && !cfg.apiKey) {
      pill.textContent = 'Local Proxy Ready';
      pill.className = 'gc-status-pill';
    } else if (cfg.apiKey) {
      pill.textContent = 'API Key Saved';
      pill.className = 'gc-status-pill';
    } else {
      pill.textContent = 'Set API Key ⚙';
      pill.className = 'gc-status-pill warn';
    }
  }

  function updateSendButton() {
    const btn = document.getElementById('gc-send');
    if (!btn) return;
    if (isStreaming) {
      btn.textContent = 'Stop';
      btn.classList.add('gc-stop');
    } else {
      btn.textContent = 'Send';
      btn.classList.remove('gc-stop');
    }
  }

  function renderMessages() {
    const box = document.getElementById('gc-msgs');
    if (!box) return;
    if (!messages.length) {
      box.innerHTML = `
        <div class="gc-empty">
          <strong>Ask anything about your 105 Thermodynamics problems!</strong><br><br>
          I already have your open question, givens, course formulas (<code>Week 9 / 12 / 13</code>), and verified derivations loaded as context.<br><br>
          Try one of the quick buttons above or type your own question below.
        </div>`;
      return;
    }
    box.innerHTML = messages.map(m => {
      const content = m.role === 'user' ? escapeHtml(m.text).replace(/\n/g, '<br>') : renderMarkdown(m.text || '…');
      return `<div class="gc-msg ${m.role}">${content}${m.meta ? `<div class="gc-meta">${escapeHtml(m.meta)}</div>` : ''}</div>`;
    }).join('');
    box.scrollTop = box.scrollHeight;
  }

  function handleSendOrStop() {
    if (isStreaming) {
      if (abortCtrl) abortCtrl.abort();
      return;
    }
    const input = document.getElementById('gc-input');
    const txt = (input.value || '').trim();
    if (!txt) return;
    input.value = '';
    sendMessage(txt);
  }

  const FALLBACK_ORDER = ['gemini-4-hydrogen', 'gemini-3.5-flash-lite', 'gemini-4-argon', 'gemini-4-neon'];

  async function sendMessage(userText) {
    if (!cfg.apiKey && !proxyHasKey) {
      showSettings = true;
      document.getElementById('gc-settings').classList.remove('hidden');
      messages.push({ role: 'error', text: 'Please enter your Gemini API key in Settings (⚙) — or start `python server.py` with GEMINI_API_KEY set.' });
      renderMessages();
      return;
    }

    messages.push({ role: 'user', text: userText });
    const assistantMsg = { role: 'assistant', text: '', meta: 'Thinking…' };
    messages.push(assistantMsg);
    isStreaming = true;
    abortCtrl = new AbortController();
    updateSendButton();
    renderMessages();

    const endpoint = proxyPresent ? '/api/chat' : INTERACTIONS_URL;
    const headers = { 'Content-Type': 'application/json' };
    if (cfg.apiKey) {
      headers['x-goog-api-key'] = cfg.apiKey;
    }

    const preferred = (previousInteractionId && lastInteractionModel) ? lastInteractionModel : cfg.model;
    const candidates = [preferred, ...FALLBACK_ORDER.filter(m => m !== preferred)];
    const sysInst = buildSystemInstruction();

    try {
      let lastErr = null;
      for (let i = 0; i < candidates.length; i++) {
        const modelToUse = candidates[i];
        if (i > 0) {
          assistantMsg.text = '';
          assistantMsg.meta = `${candidates[i - 1]} busy (503) — switching to ${modelToUse}…`;
          renderMessages();
        }
        // Build Interactions API v1 payload (system_instruction re-specified every turn per API spec)
        const payload = {
          model: modelToUse,
          input: userText,
          system_instruction: sysInst,
          stream: true
        };
        if (previousInteractionId && modelToUse === lastInteractionModel) {
          payload.previous_interaction_id = previousInteractionId;
        }

        const res = await fetch(endpoint, {
          method: 'POST',
          headers,
          body: JSON.stringify(payload),
          signal: abortCtrl.signal
        });

        if (!res.ok) {
          let errDetail = `HTTP ${res.status}`;
          try {
            const errJson = await res.json();
            errDetail = errJson?.error?.message || errJson?.message || JSON.stringify(errJson);
          } catch {
            errDetail = await res.text() || errDetail;
          }
          lastErr = new Error(errDetail);
          if ((res.status === 503 || res.status === 429) && i < candidates.length - 1) {
            continue;
          }
          throw lastErr;
        }

        const activeModel = modelToUse;
        const contentType = res.headers.get('content-type') || '';
        if (contentType.includes('text/event-stream') && res.body) {
          await consumeSSE(res.body, assistantMsg, activeModel);
        } else {
          const data = await res.json();
          if (data.id) previousInteractionId = data.id;
          assistantMsg.text = extractOutputText(data);
          assistantMsg.meta = formatUsageMeta(data, activeModel);
          renderMessages();
        }
        lastInteractionModel = activeModel;
        lastErr = null;
        break;
      }
      if (lastErr) throw lastErr;
    } catch (err) {
      if (err.name === 'AbortError') {
        assistantMsg.meta = 'Stopped.';
        if (!assistantMsg.text) assistantMsg.text = '(Generation stopped)';
      } else {
        assistantMsg.role = 'error';
        assistantMsg.text = `Gemini API Error: ${err.message}`;
        assistantMsg.meta = 'Check your API key, model access, or try selecting another model in Settings (⚙).';
      }
      renderMessages();
    } finally {
      isStreaming = false;
      abortCtrl = null;
      updateSendButton();
    }
  }

  async function consumeSSE(body, assistantMsg, activeModel) {
    const reader = body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      const frames = buffer.split(/\r?\n\r?\n/);
      buffer = frames.pop() || '';

      for (const frame of frames) {
        const dataLines = frame
          .split(/\r?\n/)
          .filter(l => l.startsWith('data:'))
          .map(l => l.slice(5).trim());
        if (!dataLines.length) continue;
        const raw = dataLines.join('\n');
        if (raw === '[DONE]') continue;

        let ev;
        try { ev = JSON.parse(raw); } catch { continue; }

        if (ev.event_type === 'interaction.created' && ev.interaction?.id) {
          previousInteractionId = ev.interaction.id;
        } else if (ev.event_type === 'step.delta') {
          if (ev.delta?.type === 'text' && ev.delta.text) {
            assistantMsg.text += ev.delta.text;
            assistantMsg.meta = `${activeModel} · streaming…`;
            renderMessages();
          }
        } else if (ev.event_type === 'interaction.completed') {
          if (ev.interaction?.id) previousInteractionId = ev.interaction.id;
          if (!assistantMsg.text && ev.interaction) {
            assistantMsg.text = extractOutputText(ev.interaction);
          }
          assistantMsg.meta = formatUsageMeta(ev.interaction, activeModel);
          renderMessages();
        } else if (ev.event_type === 'error' || ev.error) {
          throw new Error(ev.error?.message || 'Streaming error from Gemini API');
        }
      }
    }
    if (!assistantMsg.text) {
      assistantMsg.text = '(No text returned by model)';
      assistantMsg.meta = activeModel;
      renderMessages();
    }
  }

  function extractOutputText(interaction) {
    if (!interaction) return '';
    if (interaction.output_text) return interaction.output_text;
    const steps = Array.isArray(interaction.steps) ? interaction.steps : [];
    const parts = [];
    for (const s of steps) {
      if (s.type === 'model_output' && Array.isArray(s.content)) {
        for (const c of s.content) {
          if (c.type === 'text' && c.text) parts.push(c.text);
        }
      }
    }
    return parts.join('');
  }

  function formatUsageMeta(interaction, activeModel) {
    const m = activeModel || cfg.model;
    const tokens = interaction?.usage?.total_tokens;
    const suffix = activeModel && activeModel !== cfg.model ? ' (auto-fallback)' : '';
    return tokens ? `${m}${suffix} · ${tokens} tokens` : `${m}${suffix}`;
  }

  // Expose public hook for index.html header button & context sync
  window.GeminiTutor = {
    open: () => toggleDrawer(true),
    toggle: () => toggleDrawer(),
    syncContext: () => updateContextLabel(),
    reset: () => resetChat()
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountUI);
  } else {
    mountUI();
  }
})();
