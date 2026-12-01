  /* 자료(DATA·GUIDE·CONTENT·LAZY)는 index.html 안에 있어요. */
  const CATS = ["전체", "가이드", "시스템", "제작·생활", "직업·마법", "사냥터·지역", "파티·토벌", "PvP", "이벤트", "꾸밈", "소식"];
  const S = GUIDE.stageNames;
  const C = GUIDE.classNames;
  const MENUS = [["today", "오늘"], ["intro", "입문 코스"], ["kb", "백과"], ["lib", "자료실"]];
  const VIEWS = ["pick", "today", "intro", "kb", "lib", "search"];
  const LIBS = [["guides", "디스코드 공략"], ["videos", "영상 도감"], ["faq", "질문 모음"], ["words", "용어 사전"], ["news", "패치 기록"]];
  const LIB_NAME = Object.fromEntries(LIBS);
  const CIRC = ["", "①", "②", "③", "④", "⑤"];
  const MOBILE = matchMedia("(max-width: 720px)");
  const CLASS_VIDEOS = ["1eXWNbVvjZ0", "sIKdeChAtow", "wYOEp9sTzI8", "J_bcvfiHu2I", "vQQO3bMAWB0", "cj8RONghN7U"];
  const PREF = "bonghwang-guide:v4";
  const OLD_PREFS = ["bonghwang-guide:v3", "bonghwang-videos:v2"];
  const CHECK_KEY = "bonghwang-guide:checks:v1";
  const INTRO_LEAD = "메이플스토리 월드에서 옛 바람의나라를 다시 연 서버 「신바람: 봉황」의 공략이에요(넥슨 바람의나라 클래식과는 다른 곳이에요). 공식 디스코드 공지·공략 글·질문게시판·채팅과 공식 유튜브 영상을 모아, 가장 최근 공지를 먼저 따라 정리했어요.";
  // 옛 주소(탭·섹션 id) → 새 자리. "주소#요소"면 그 요소로 가요.
  const LEGACY = {
    start: "intro-1", grow: "today", daily: "today", stageview: "today#t-goal", checklist: "today#t-todo",
    class: "k-class", disc: "k-class#disc", gear: "kb-gear", quests: "kb-grade", route99: "intro-4#route99", where: "kb",
    faq: "lib-faq", words: "lib-words", guides: "lib-guides", "g-all": "lib-guides#g-all", videos: "lib-videos", news: "lib-news",
    "t-classes": "intro-2", "t-keys": "intro-3", "t-cmds": "intro-3",
  };

  const SLUG = CONTENT.classSlug;
  const SLUG_CLS = Object.fromEntries(Object.entries(SLUG).map(([c, s]) => [s, c]));
  const KB = CONTENT.kb;
  const KB_BY = Object.fromEntries(KB.map((c) => [c.key, c]));
  const GROUP_NAME = Object.fromEntries(CONTENT.kbGroups);
  // 받는 곳. 사이트 판은 처음에 체크리스트에 걸린 카드만 있고, 백과 자료를 받으면 모두 채워요.
  const WHERE_BY = {};
  const fillWhere = () => KB.forEach((c) => { if (c.w) WHERE_BY[c.key] = { ...c.w, key: c.key, name: c.title }; });
  fillWhere();
  const CHECK_OF = {};
  CONTENT.checks.forEach((c) => {
    const k = CONTENT.checkWhere[c.id] || c.id;
    (CHECK_OF[k] = CHECK_OF[k] || []).push(c);
  });

  const state = {
    view: "today", cls: "전사", stage: 0, picked: false, introStep: 1,
    kbGroup: "all", kbClass: null, kbOpen: new Set(), lib: "guides",
    back: null, sq: "", preSearch: null, sMore: new Set(),
    cat: "전체", q: "", newest: true, open: new Set(), all: false, mine: false, others: new Set(),
    faqQ: "", faqTopic: "전체", wordQ: "",
    gQ: "", gCat: "전체", gLevel: "전체", gMine: false, gFresh: false, gOpen: new Set(),
    gSum: new Set(), gMore: new Set(), gCmShut: new Set(),
  };
  const $ = (id) => document.getElementById(id);
  const byId = Object.fromEntries(DATA.map((d) => [d.id, d]));
  const ytUrl = (id) => "https://www.youtube.com/watch?v=" + id;
  const short = (d) => d.slice(5).replace("-", ".");
  const plain = (s) => String(s).replace(/<[^>]+>/g, "");
  const decode = (s) => s.replace(/&(amp|lt|gt|quot|#x27|#39);/g, (m, k) => ({ amp: "&", lt: "<", gt: ">", quot: '"', "#x27": "'", "#39": "'" }[k]));
  // 출처 칩을 뺀 맨 글자(요약 줄·검색용)
  const bare = (s) => decode(plain(String(s || "").replace(/<(span|a) class="src[^"]*"[^>]*>[^<]*<\/\1>/g, ""))).replace(/\s+/g, " ").trim();
  const bulletText = (b) => (plain(b.text) + " " + b.sub.map(plain).join(" ")).toLowerCase();
  const WORD_BY_TERM = {};
  const GUIDES = CONTENT.guides;
  const GUIDE_BY_ID = Object.fromEntries(GUIDES.map((g) => [g.id, g]));
  const guideHash = (h) => (/^g\d{15,20}$/.test(h) && GUIDE_BY_ID[h.slice(1)] ? h.slice(1) : null);

  /* ---------- 나눠 불러오기 ----------
     사이트 판은 영상·백과·질문·용어·입문·디스코드 공략·패치 자료를 묶음별 json으로 나눠 두고, 그 화면을 열 때 받아요.
     받기 전에는 겉만 있는 자리표시(키·제목·id 등)가 있고, 받은 묶음을 같은 자리에 합쳐요. 아티팩트 판은 처음부터 모두 있어요. */
  const PARTS = ["kb", "faq", "words", "intro", "gmeta", "guides", "gsearch", "videos", "news"];
  // 묶음을 합친 뒤 할 일(아티팩트 판은 시작할 때 모두 해요)
  const PART_INIT = {
    kb() {
      fillWhere();
      // 체크리스트에 걸린 카드는 그 줄의 단계 범위로 강조해요(모든 단계에 걸치면 강조하지 않아요).
      KB.forEach((c) => {
        const cs = CHECK_OF[c.key];
        if (c.st || !cs) return;
        const lo = Math.min(...cs.map((x) => x.st[0])), hi = Math.max(...cs.map((x) => x.st[1]));
        if (lo > 0 || hi < S.length - 1) c.st = [lo, hi];
      });
    },
    videos() {
      DATA.forEach((d) => {
        d.search = [d.title, d.lede, d.cat, d.stage, ...d.bullets.map(bulletText)].join(" ").toLowerCase();
      });
    },
    faq() { CONTENT.faq.forEach((f, i) => { f.i = i; f.search = (plain(f.q) + " " + plain(f.a) + " " + f.topic).toLowerCase(); }); },
    words() {
      CONTENT.words.forEach((w, i) => { w.i = i; w.search = (w.term + " " + w.aka.join(" ") + " " + plain(w.text)).toLowerCase(); });
      CONTENT.words.forEach((w) => { WORD_BY_TERM[w.term] = w; });
    },
  };
  // 화면마다 먼저 받아 둘 묶음
  const NEED = {
    intro: ["intro"], kb: ["kb", "faq", "gmeta"],
    guides: ["gmeta", "guides"], videos: ["videos"], faq: ["faq"], words: ["words"], news: ["news"],
    search: ["kb", "intro", "faq", "words", "gmeta", "guides", "videos", "news"],
  };
  const HAVE = new Set(LAZY ? [] : PARTS);
  if (!LAZY) PARTS.forEach((p) => PART_INIT[p] && PART_INIT[p]());
  const ROOT = { DATA, CONTENT };
  const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);
  // 받은 묶음을 자리표시에 합쳐요. 배열은 같은 순서끼리, 객체는 키끼리 합쳐요.
  function mergeInto(dst, src) {
    for (const [k, v] of Object.entries(src)) {
      const d = dst[k];
      if (Array.isArray(v) && Array.isArray(d)) v.forEach((x, i) => { if (isObj(x) && isObj(d[i])) mergeInto(d[i], x); else d[i] = x; });
      else if (isObj(v) && isObj(d)) mergeInto(d, v);
      else dst[k] = v;
    }
  }
  const inflight = {};
  function fetchPart(p) {
    if (HAVE.has(p)) return Promise.resolve();
    return inflight[p] || (inflight[p] = fetch(LAZY.parts[p])
      .then((r) => { if (!r.ok) throw new Error(p + " " + r.status); return r.json(); })
      .then((d) => { mergeInto(ROOT, d); HAVE.add(p); if (PART_INIT[p]) PART_INIT[p](); })
      .finally(() => { delete inflight[p]; }));
  }
  let pending = 0, loadTimer = 0, retryLoad = null;
  // 테스트가 받는 중인지 보는 데 써요.
  function lazyBusy() { return pending > 0; }
  function loadNote(kind) {
    const el = $("loadnote");
    clearTimeout(loadTimer);
    if (kind === "busy") {
      // 금방 끝나면 깜박이지 않게 조금 기다렸다가 보여 줘요.
      loadTimer = setTimeout(() => { if (pending) { el.className = "loadnote"; el.textContent = "자료를 받는 중이에요…"; el.hidden = false; } }, 150);
    } else if (kind === "fail") {
      el.className = "loadnote fail";
      el.innerHTML = `<span>자료를 받지 못했어요. 인터넷 연결을 확인해 주세요.</span><button class="btn small" type="button" id="load-retry">다시 시도</button><button class="btn small" type="button" id="load-reload">새로 고침</button>`;
      el.hidden = false;
    } else el.hidden = true;
  }
  // 필요한 묶음이 없으면 받은 뒤 fn을 부르고 true를 돌려줘요. 다 있으면 false(부르는 쪽이 바로 이어 가요).
  function later(need, fn) {
    const miss = need.filter((p) => !HAVE.has(p));
    if (!miss.length) return false;
    pending++;
    loadNote("busy");
    Promise.all(miss.map(fetchPart)).then(() => {
      pending--;
      retryLoad = null;
      if (!pending) loadNote("");
      fn();
    }, () => {
      pending--;
      retryLoad = () => withParts(need, fn);
      loadNote("fail");
      // 처음 여는 주소의 자료를 못 받았으면 빈 화면 대신 첫 화면을 보여 줘요.
      if (VIEWS.every((v) => $("v-" + v).hidden)) go(state.picked ? "today" : "pick");
    });
    return true;
  }
  const withParts = (need, fn) => { if (!later(need, fn)) fn(); };
  const libNeed = (k) => (k === "guides" && state.gQ.trim() ? [...NEED.guides, "gsearch"] : NEED[k] || []);
  function needOf(route) {
    let [h] = String(route || "").replace(/^#/, "").split("#");
    if (LEGACY[h]) h = LEGACY[h].split("#")[0];
    let m;
    if (/^intro/.test(h)) return NEED.intro;
    if (/^(kb|k-|wh-)/.test(h)) return NEED.kb;
    if ((m = /^lib(?:-(\w+))?$/.exec(h))) return libNeed(m[1] || state.lib);
    if (guideHash(h)) return libNeed("guides");
    if (byId[h]) return NEED.videos;
    if (/^faq-\d+$/.test(h)) return NEED.faq;
    if (/^w-\d+$/.test(h)) return NEED.words;
    return [];
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }
  function highlight(htmlText, q) {
    if (!q) return htmlText;
    const re = new RegExp("(" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
    return htmlText.split(/(<[^>]+>)/).map((part) => (part.startsWith("<") ? part : part.replace(re, "<mark>$1</mark>"))).join("");
  }
  // 받침에 맞춰 「으로/로」
  function ro(word) {
    const ch = word.trim().slice(-1), code = ch.charCodeAt(0) - 0xac00;
    if (/\d/.test(ch)) return "036".includes(ch) ? "으로" : "로";
    if (code < 0 || code > 11171) return "(으)로";
    const jong = code % 28;
    return jong === 0 || jong === 8 ? "로" : "으로";
  }
  const list = (items) => `<ul>${items.map((t) => `<li>${t}</li>`).join("")}</ul>`;
  const spells = (rows) => `<dl class="spells">${rows.map(([n, t]) => `<dt>${esc(n)}</dt><dd>${t}</dd>`).join("")}</dl>`;
  const titleOf = (cls, s) => GUIDE.classes[cls].titles[s];
  const chip = (kind, label) => `<span class="src s-${kind}">${label}</span>`;
  const flash = (el) => { el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); };

  /* ---------- Storage (every access guarded) ---------- */
  let storageOK = false;
  function readJSON(key) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : null;
    } catch (e) { return null; }
  }
  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
  }
  function testStorage() {
    try {
      const k = "bonghwang-guide:probe";
      localStorage.setItem(k, "1");
      localStorage.removeItem(k);
      return true;
    } catch (e) { return false; }
  }
  function load() {
    storageOK = testStorage();
    let saved = readJSON(PREF);
    if (!saved) {
      // 예전 판에서 고른 직업·승급이 있으면 이미 고른 것으로 봐요.
      for (const k of OLD_PREFS) {
        const o = readJSON(k);
        if (o && C.includes(o.cls)) { saved = { cls: o.cls, stage: o.stage, picked: true }; break; }
      }
    }
    saved = saved || {};
    if (C.includes(saved.cls)) state.cls = saved.cls;
    if (Number.isInteger(saved.stage) && saved.stage >= 0 && saved.stage < S.length) state.stage = saved.stage;
    if (Number.isInteger(saved.intro) && saved.intro >= 1 && saved.intro <= 5) state.introStep = saved.intro;
    state.picked = saved.picked === true;
  }
  function save() {
    writeJSON(PREF, { cls: state.cls, stage: state.stage, picked: state.picked, intro: state.introStep });
  }

  /* Checklist: daily checks reset at 0시 KST, weekly checks on Monday 0시 KST */
  const kstNow = () => new Date(Date.now() + 9 * 3600 * 1000);
  const dayKey = () => kstNow().toISOString().slice(0, 10);
  function weekKey() {
    const d = kstNow();
    const back = (d.getUTCDay() + 6) % 7;
    return new Date(d.getTime() - back * 86400000).toISOString().slice(0, 10);
  }
  let checks = { day: "", week: "", d: {}, w: {} };
  function loadChecks() {
    const c = readJSON(CHECK_KEY);
    if (c && typeof c === "object") {
      checks = {
        day: typeof c.day === "string" ? c.day : "",
        week: typeof c.week === "string" ? c.week : "",
        d: c.d && typeof c.d === "object" ? c.d : {},
        w: c.w && typeof c.w === "object" ? c.w : {},
      };
    }
    freshen();
  }
  function freshen() {
    const dk = dayKey();
    const wk = weekKey();
    let changed = false;
    if (checks.day !== dk) { checks.day = dk; checks.d = {}; changed = true; }
    if (checks.week !== wk) { checks.week = wk; checks.w = {}; changed = true; }
    if (changed) writeJSON(CHECK_KEY, checks);
    return changed;
  }
  const bucket = (g) => (g === "day" ? checks.d : checks.w);

  /* ---------- Highlight helpers ---------- */
  const stHit = (m) => Array.isArray(m.st) && m.st[0] <= state.stage && state.stage <= m.st[1];
  const clsHit = (m) => Array.isArray(m.cls) && m.cls.includes(state.cls);
  function hitCls(m) {
    const out = [];
    if (stHit(m)) out.push("now");
    if (clsHit(m)) out.push("mine");
    return out.join(" ");
  }
  function hitBadge(m) {
    if (clsHit(m)) return `<span class="hit mine">내 직업</span>`;
    if (stHit(m)) return `<span class="hit now">${S[state.stage]}</span>`;
    return "";
  }

  /* ---------- Stage scope: what is outside the chosen step folds away ---------- */
  const tagged = (m) => Array.isArray(m.st);
  const stOut = (m) => tagged(m) && !stHit(m);
  const isNext = (m) => tagged(m) && m.st[0] === state.stage + 1;
  function scopeLabel(items) {
    const s = state.stage;
    const st = items.filter(tagged);
    if (st.length && st.every((m) => m.st[1] < s)) return "지난 단계";
    if (st.length && st.every((m) => m.st[0] > s)) return "다음 단계";
    return "다른 단계";
  }
  function fold(label, n, inner) {
    return `<details class="fold"><summary>${label} ${n}개 더 보기</summary><div class="fold-b">${inner}</div></details>`;
  }
  function blockOut(b) {
    if (stOut(b)) return true;
    return b.t === "table" && b.rows.length > 0 && b.rows.every(tagged) && !b.rows.some(stHit) && !b.rows.some(isNext);
  }
  function blockTags(b) {
    return tagged(b) ? [b] : b.t === "table" ? b.rows : [];
  }

  /* ---------- Generic content blocks ---------- */
  // all: 단계와 상관없이 모두 펼쳐요(입문 코스처럼 순서대로 읽는 곳).
  function blocks(items, all) {
    if (all) return (items || []).map((b) => block(b, true)).join("");
    const out = [];
    let run = [];
    const flush = () => {
      if (!run.length) return;
      const head = run[0].t === "h" ? plain(run[0].text) : "";
      const label = scopeLabel(run.flatMap(blockTags));
      const n = run.filter((b) => b.t !== "h").length;
      const inner = run.map((b) => block(b, true)).join("");
      out.push(head
        ? `<details class="fold"><summary>${esc(head)} · ${label} 내용</summary><div class="fold-b">${inner}</div></details>`
        : fold(label, n, inner));
      run = [];
    };
    for (const b of items || []) {
      if (blockOut(b)) { run.push(b); continue; }
      flush();
      out.push(block(b));
    }
    flush();
    return out.join("");
  }
  function splitScope(items, all) {
    if (all) return [items, []];
    return [items.filter((m) => !stOut(m)), items.filter(stOut)];
  }
  function block(b, all) {
    switch (b.t) {
      case "h": return `<h3 class="sec"${b.id ? ` id="${b.id}"` : ""}>${b.text}</h3>${b.sub ? `<p class="sub">${b.sub}</p>` : ""}`;
      case "p": return `<p class="para">${b.text}</p>`;
      case "list":
      case "warn": {
        const [shown, hidden] = splitScope(b.items, all);
        const li = (arr) => `<ul class="${b.t === "warn" ? "warn" : "ul"}">${arr.map((i) => `<li class="${hitCls(i)}">${i.text}</li>`).join("")}</ul>`;
        return (b.k ? `<h4 class="kc-k">${b.k}</h4>` : "") + (shown.length ? li(shown) : "") + (hidden.length ? fold(scopeLabel(hidden), hidden.length, li(hidden)) : "");
      }
      case "cards": {
        const [shown, hidden] = splitScope(b.items, all);
        const grid = (arr) => (b.items.length >= 5 ? sumRows(arr) : `<div class="cards">${arr.map(card).join("")}</div>`);
        return (shown.length ? grid(shown) : "") + (hidden.length ? fold(scopeLabel(hidden), hidden.length, grid(hidden)) : "");
      }
      case "table": return table(b, all);
      case "details": return details(b, all);
      case "callout": return `<div class="callout tone-${b.tone || "gold"}"><div class="k">${b.k}</div><p>${b.text}</p></div>`;
      case "steps": return `<ol class="steps">${b.items.map((s, i) => `<li><span class="n">${i + 1}</span><div><b>${s.h}</b><p>${s.body}</p></div></li>`).join("")}</ol>`;
      case "custom": return CUSTOM[b.key] ? CUSTOM[b.key](b) : "";
      default: return "";
    }
  }
  function card(c) {
    const body = c.list ? `<ul>${c.body.map((t) => `<li>${t}</li>`).join("")}</ul>` : c.body.map((t) => `<p>${t}</p>`).join("");
    return `<div class="card2${c.wide ? " wide" : ""} ${hitCls(c)}"><h4>${c.h}</h4>${body}</div>`;
  }
  function sumRows(items) {
    return `<dl class="sumrows">${items.map((c) => {
      const body = c.list ? `<ul>${c.body.map((t) => `<li>${t}</li>`).join("")}</ul>` : c.body.map((t) => `<p>${t}</p>`).join("");
      return `<div class="sumrow ${hitCls(c)}"><dt>${c.h}${hitBadge(c)}</dt><dd>${body}</dd></div>`;
    }).join("")}</dl>`;
  }
  function table(b, all) {
    const keep = (r) => all || !tagged(r) || stHit(r) || isNext(r);
    const shownRows = b.rows.filter(keep);
    const hiddenRows = b.rows.filter((r) => !keep(r));
    if (hiddenRows.length && shownRows.length) {
      return tableHtml({ ...b, rows: shownRows }) + fold(scopeLabel(hiddenRows), hiddenRows.length, tableHtml({ ...b, rows: hiddenRows, key: null }));
    }
    return tableHtml(b);
  }
  function tableHtml(b) {
    const col = b.head.findIndex((h) => plain(h).trim() === state.cls);
    const mark = (i) => (i === col ? ' class="col-mine"' : "");
    const head = b.head.map((h, i) => `<th${mark(i)}>${h}</th>`).join("");
    const allNow = b.rows.length > 1 && b.rows.every(stHit);
    const rowCls = (r) => (allNow ? (clsHit(r) ? "mine" : "") : [hitCls(r), isNext(r) ? "next" : ""].join(" ").trim());
    const rows = b.rows.map((r) => `<tr class="${rowCls(r)}">${r.c.map((c, i) => `<td${mark(i)}>${c}</td>`).join("")}</tr>`).join("");
    const min = b.min || 620;
    return `${min > 420 ? `<div class="swipe" aria-hidden="true">표가 넓어요. 옆으로 밀어 보세요 →</div>` : ""}<div class="table-box"${b.key ? ` id="t-${b.key}"` : ""}><table style="min-width:${min}px"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>${b.note ? `<p class="tnote">${b.note}</p>` : ""}`;
  }
  function details(b, all) {
    const open = b.open || clsHit(b) || stHit(b);
    return `<details class="more ${hitCls(b)}"${open ? " open" : ""}><summary><span>${b.sum}</span>${hitBadge(b)}</summary><div class="more-b">${blocks(b.blocks, all)}</div></details>`;
  }

  /* ---------- Custom blocks ---------- */
  function picksFor(s, cls) {
    const out = [];
    const classPick = { id: GUIDE.classPickVideo[s], why: GUIDE.classes[cls].picks[s], cls: true };
    GUIDE.stagePicks[s].forEach((p, i) => {
      out.push(p);
      if (i === 0) out.push(classPick);
    });
    const seen = new Set();
    return out.filter((p) => !seen.has(p.id) && seen.add(p.id));
  }
  function pickRow(picks, cls) {
    return `<div class="pick-row">${picks.map((p) => {
      const d = byId[p.id];
      return `<button class="pick" type="button" data-pick="${d.id}">
        <img src="${d.thumb}" alt="" loading="lazy">
        ${p.cls ? `<span class="tag">${esc(cls || state.cls)}</span>` : ""}
        <span class="t">${esc(d.title)}</span>
        <span class="why">${esc(p.why)}</span>
      </button>`;
    }).join("")}</div>`;
  }
  const noSpell = (cls, s) => `${S[s]} 단계에 새로 배우는 ${cls} 마법은 자료에 따로 없어요.`;

  function trackHtml(cls, s) {
    return S.map((name, i) => {
      const t = titleOf(cls, i);
      const st = i < s ? "past" : i === s ? "now" : "";
      const q = GUIDE.classes[cls].unsure.includes(i) ? `<i class="q" title="확인 필요">?</i>` : "";
      return `<li class="${st}"><button type="button" data-stage-go="${i}" aria-pressed="${i === s}" aria-label="${name}${t ? " " + t : ""}">
        <span class="sv-dot" aria-hidden="true">${i === s ? "鳳" : ""}</span><span class="sv-s">${name}</span><span class="sv-t">${t || "—"}${q}</span></button></li>`;
    }).join("");
  }
  function routeTable() {
    const rows = CONTENT.route.map((r, i) =>
      `<tr class="${i === state.stage ? "now" : ""}"><td><button class="rowbtn" type="button" data-stage-go="${i}" data-scroll="t-goal">${S[i]}</button></td>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`
    ).join("");
    return `<div class="swipe" aria-hidden="true">표가 넓어요. 옆으로 밀어 보세요 →</div><div class="table-box"><table style="min-width:760px"><thead><tr><th>단계</th><th>사냥터</th><th>파티 · 하루 한 번</th><th>노릴 것</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  function groundTips() {
    const t = CONTENT.today.groundTips;
    const rows = t.table.rows.filter((r) => !stHit(r));
    return `<h4 class="kc-k">${t.sum}</h4>${tableHtml({ ...t.table, rows })}<p class="tnote">지금 단계(${S[state.stage]}) 줄은 위 「갈 사냥터」 칸에 있어요.</p>`;
  }
  function rewardTb(b) {
    const R = CONTENT.today.reward;
    const cols = b.arg === "tb" ? [0, 1, 2] : [0, 3, 4];
    return `<h4 class="kc-k">하루 1회 보상</h4><p class="sub">${R.sub}</p>${tableHtml({ head: cols.map((i) => R.head[i]), rows: R.rows.map((r) => ({ ...r, c: cols.map((i) => r.c[i]) })), note: R.note, min: 420 })}`;
  }
  function classPick() {
    return `<div class="classpick" role="group" aria-label="직업 고르기">${C.map((c) =>
      `<button class="opt" type="button" data-cls="${c}" aria-pressed="${state.picked && c === state.cls}">${c}</button>`).join("")}</div>
      <p class="tnote">고르면 「오늘」과 백과가 그 직업에 맞춰 바뀌어요. 위쪽 「내 캐릭터」에서 언제든 바꿀 수 있어요.</p>`;
  }
  function introDone() {
    return `<div class="introdone"><p>입문 코스는 여기까지예요. 매일은 「오늘」에서 내 단계 할 일을 챙기고, 궁금한 건 위 검색창이나 백과에서 찾아요.</p>
      <div class="filter-row"><button class="btn" type="button" data-nav="kb">백과 둘러보기</button><button class="btn" type="button" data-nav="lib-faq">질문 모음 보기</button></div></div>`;
  }

  function checkCard(g, title, items) {
    const secs = [];
    items.filter((c) => c.g === g).forEach((c) => {
      let sec = secs.find((x) => x.name === c.sec);
      if (!sec) { sec = { name: c.sec, items: [] }; secs.push(sec); }
      sec.items.push(c);
    });
    const all = secs.flatMap((x) => x.items);
    const seen = new Set();
    const done = all.filter((c) => bucket(g)[c.id]).length;
    const pct = all.length ? Math.round((done / all.length) * 100) : 0;
    const body = all.length
      ? secs.map((x) => `<p class="ck-sec">${esc(x.name)}</p><ul class="ck-list">${x.items.map((c) => {
          const on = !!bucket(g)[c.id];
          return `<li><label class="chk${on ? " on" : ""}"><input type="checkbox" data-check="${c.id}" data-g="${g}"${on ? " checked" : ""}><span>${c.text}</span></label>${whereLine(c, seen)}</li>`;
        }).join("")}</ul>`).join("")
      : `<p class="ck-empty">이 단계에 해당하는 항목이 없어요.</p>`;
    return `<div class="ck-card" data-ck="${g}">
      <div class="ck-head"><h4>${title}</h4><span class="ck-count"><b>${done}</b> / ${all.length}</span>
        <button class="btn small" type="button" data-check-reset="${g}">${g === "day" ? "오늘" : "이번 주"} 체크 지우기</button></div>
      <div class="ck-bar"><span style="width:${pct}%"></span></div>
      ${body}
    </div>`;
  }
  function checklist() {
    freshen();
    const today = checks.day;
    const items = CONTENT.checks.filter((c) => c.st[0] <= state.stage && state.stage <= c.st[1] && (!c.until || today <= c.until));
    return `<div id="checklist">
      <div class="ck-meta"><span class="step">${S[state.stage]}</span><span>기준 · 직업과 상관없이 같아요 · 오늘 ${short(today)}(한국 시간)</span>
        ${storageOK ? "" : `<span class="warnline">이 브라우저는 저장이 막혀 있어 새로 고치면 체크가 지워져요.</span>`}</div>
      <div class="ck-grid">${checkCard("day", "오늘", items)}${checkCard("week", "이번 주", items)}</div>
      <p class="tnote">승급을 바꾸면 그 단계 항목으로 바뀌어요. 낮은 단계 일퀘 중에도 계속 받을 수 있는 게 있어요(예: 선비족 소탕은 1차 이상). ${chip("notice", "공지")} 줄마다 「받는 곳」은 누구(NPC) · 어디예요. 모든 퀘스트·제작·이동의 받는 곳은 <a href="#kb" data-tab-go="kb">백과</a>에 카드로 모았어요.</p>
    </div>`;
  }
  function updateCheckCard(g) {
    const cardEl = document.querySelector(`.ck-card[data-ck="${g}"]`);
    if (!cardEl) return;
    const boxes = [...cardEl.querySelectorAll("input[data-check]")];
    const done = boxes.filter((b) => b.checked).length;
    cardEl.querySelector(".ck-count b").textContent = String(done);
    cardEl.querySelector(".ck-bar span").style.width = (boxes.length ? Math.round((done / boxes.length) * 100) : 0) + "%";
  }

  /* Where: 받는 곳 (백과 카드의 뼈대) */
  function sureBadge(w) {
    if (w.sure === "유저 답") return `<span class="wb wb-user" title="운영진 자료에는 없고 유저 답만 있어요">유저 답</span>`;
    if (w.sure === "확인 필요") return `<span class="wb wb-diff" title="자료끼리 달라요. 카드를 펼치면 무엇이 다른지 보여요">자료끼리 다름</span>`;
    return "";
  }
  function sureCell(w) {
    if (w.sure === "확실") return `<span class="wb-sure">확실</span>`;
    if (w.sure === "자료에 없음") return `<span class="wb wb-none">자료에 없음</span>`;
    return sureBadge(w);
  }
  const noData = (h) => (plain(h) === "자료에 없음" ? `<span class="wh-nodata">자료에 없음</span>` : h);
  function whereLine(c, seen) {
    const key = CONTENT.checkWhere[c.id] || c.id;
    const w = WHERE_BY[key];
    if (!w) return "";
    if (seen && seen.has(key)) {
      return `<div class="cw"><p class="cw-line cw-same"><span class="cw-k">받는 곳</span>위 줄과 같아요 · <b>${w.npc}</b> <a href="#k-${key}" data-where-go="${key}">카드 보기</a></p></div>`;
    }
    if (seen) seen.add(key);
    let place = noData(w.where);
    let cond = w.cond;
    if (key === "tb") {
      const t = WHERE_BY[CONTENT.stageTb[state.stage]];
      if (t) { place = `${S[state.stage]} 토벌대장은 ${t.where}`; cond = ""; }
    }
    const extra = [cond && `조건 ${cond}`, w.reset && `초기화 ${w.reset}`].filter(Boolean).join(" · ");
    return `<div class="cw">
      <p class="cw-line"><span class="cw-k">받는 곳</span><b>${noData(w.npc)}</b> · ${place}${extra ? ` · ${extra}` : ""} ${sureBadge(w)}</p>
      <details class="cw-more"><summary>하는 법·출처${w.conflict ? " · 다른 점" : ""}</summary><div class="cw-body">
        <p><b>하는 법</b>${w.how ? w.how : `<span class="wh-nodata">자료에 없음</span>`}</p>
        ${w.conflict ? `<p class="diff"><b>자료끼리 다른 점</b>${w.conflict}</p>` : ""}
        <p><b>출처</b>${w.src}</p>
        <button class="linkbtn" type="button" data-where-go="${key}">백과 카드에서 모두 보기 →</button>
      </div></details>
    </div>`;
  }
  const CUSTOM = { checklist, routeTable, groundTips, rewardTb, classPick, introDone };

  /* ---------- 처음 들어온 화면: 내 캐릭터 고르기 ---------- */
  let pickTouched = { cls: false, stage: false };
  function renderPick() {
    const on = (k, v) => pickTouched[k] && state[k] === v;
    $("b-pick").innerHTML = `<div class="pick-card">
      <div class="pick-top"><span class="seal" aria-hidden="true">鳳</span><div><p class="eyebrow">신바람:봉황 · 처음 하는 분을 위한 공략</p><h1>봉황 길잡이</h1></div></div>
      <p class="lead">내 캐릭터를 고르면 오늘 할 일, 다음 승급까지 할 일, 갈 사냥터와 장비를 그 단계에 맞춰 보여 드려요.</p>
      <div class="pick-q"><span class="pick-k" id="pk-cls">직업</span><div class="me-opts" role="group" aria-labelledby="pk-cls">${C.map((c) =>
        `<button class="opt" type="button" data-pick-cls="${c}" aria-pressed="${on("cls", c)}">${c}<small>${esc(GUIDE.classes[c].role)}</small></button>`).join("")}</div></div>
      <div class="pick-q"><span class="pick-k" id="pk-st">승급 단계</span><div class="me-opts" role="group" aria-labelledby="pk-st">${S.map((s, i) =>
        `<button class="opt" type="button" data-pick-stage="${i}" aria-pressed="${on("stage", i)}">${s}</button>`).join("")}</div></div>
      <button class="btn primary pick-go" type="button" data-pick-go>${state.cls} · ${S[state.stage]}${ro(S[state.stage])} 오늘 할 일 보기 →</button>
      <div class="pick-alt">
        <button class="pick-new" type="button" data-pick-new><b>막 시작했어요</b><span>입문 코스에서 서버 소개, 직업 고르기, 처음 30분, 1~99 사냥 루트를 순서대로 봐요.</span></button>
        <button class="linkbtn" type="button" data-pick-skip>고르지 않고 기본값(전사 · ~99)으로 둘러보기</button>
      </div>
      <p class="pick-note">비공식 팬 공략이에요. 넥슨·메이플스토리 월드·신바람 운영진과 관계없어요.</p>
    </div>`;
  }

  /* ---------- 오늘 ---------- */
  function foldBox(f) {
    const [first, ...rest] = f.blocks;
    const head = first && first.t === "h" ? first : null;
    return `<details class="tfold" id="fold-${f.id}"><summary>${esc(f.title)}</summary><div class="more-b">${head && head.sub ? `<p class="sub">${head.sub}</p>` : ""}${blocks(head ? rest : f.blocks, true)}</div></details>`;
  }
  function rewardFold() {
    const R = CONTENT.today.reward;
    const row = R.rows.find(stHit);
    const line = row ? `${S[state.stage]}: 토벌 ${bare(row.c[1])} · 1인 ${bare(row.c[2])} · 대돌격 S ${bare(row.c[3]).split("/")[0].trim()}` : "토벌·대돌격은 1차 승급부터";
    return `<details class="tfold" id="fold-reward"><summary>하루 1회 콘텐츠 보상<small>${esc(line)}</small></summary><div class="more-b">
      <p class="sub">${R.sub}</p>
      ${row ? `<dl class="rw-line"><dt>${R.head[1]}</dt><dd>${row.c[1]}</dd><dt>${R.head[2]}</dt><dd>${row.c[2]}</dd><dt>대돌격</dt><dd>S / A / B / C / 실패 = ${row.c[3]} · 장소 ${row.c[4]}</dd></dl>` : `<p class="note">토벌과 대돌격은 1차 승급부터 할 수 있어요.</p>`}
      <p class="tnote">${R.note}</p>
      <p class="tnote">모든 단계 보상과 하는 법은 <a href="#k-tb" data-where-go="tb">토벌 카드</a> · <a href="#k-dg" data-where-go="dg">대돌격 카드</a>에 있어요.</p>
    </div></details>`;
  }
  function nextPreview() {
    const s = state.stage, cls = state.cls;
    if (s >= S.length - 1) return `<div class="nextbox"><p class="note">5차(존좌)가 지금 마지막 승급이에요. 5차 전용 사냥터와 6차 승급이 예고됐어요. ${chip("notice", "공지 11-29")}</p></div>`;
    const n = s + 1, g = GUIDE.stages[n], ks = GUIDE.classes[cls].stages[n], t = titleOf(cls, n);
    return `<div class="nextbox">
      <div class="nb-h"><span class="step">${S[n]}</span><b>${t ? `${cls} ${esc(t)}` : esc(g.label)}</b><span class="exp">${esc(g.label)} · ${esc(g.exp)}</span></div>
      <dl class="ds-dl">
        <dt>새 마법</dt><dd>${ks.spells.length ? ks.spells.map(([nm]) => esc(nm)).join(" · ") : esc(noSpell(cls, n))}</dd>
        <dt>사냥터</dt><dd>${list(g.grounds)}</dd>
        <dt>그다음 승급</dt><dd>${g.next || "5차(존좌)가 마지막 승급이에요."}</dd>
      </dl>
      <button class="linkbtn" type="button" data-stage-go="${n}" data-scroll="t-goal">${S[n]} 단계로 바꿔서 보기 →</button>
    </div>`;
  }
  function newsMini() {
    const rows = CONTENT.news.slice(0, 3).map(([d, its]) => `<li><span class="d">${d.replace("-", ".")}</span><ul>${its.slice(0, 2).map((t) => `<li>${t}</li>`).join("")}${its.length > 2 ? `<li class="more"><a href="#n-${d}" data-tab-go="lib-news#n-${d}">이날 ${its.length - 2}개 더 보기</a></li>` : ""}</ul></li>`).join("");
    return `<ol class="newsmini">${rows}</ol><button class="linkbtn" type="button" data-tab-go="lib-news">패치 기록 전체 보기 →</button>`;
  }
  function renderToday() {
    const s = state.stage, cls = state.cls, g = GUIDE.stages[s], k = GUIDE.classes[cls], ks = k.stages[s], title = titleOf(cls, s);
    const T = CONTENT.today;
    const unsure = k.unsure.includes(s) ? ` ${chip("check", "확인 필요")}` : "";
    const spellBody = ks.spells.length ? spells(ks.spells) : `<p class="note">${ks.note || esc(noSpell(cls, s))}</p>`;
    const tipRow = T.groundTips.table.rows.find(stHit);
    const disc = CONTENT.classDisc[cls];
    const discRow = disc && disc[1].rows.find(stHit);
    const next = g.next || `5차(존좌)가 지금 마지막 승급이에요. 5차 전용 사냥터와 6차 승급이 예고됐어요. ${chip("notice", "공지 11-29")}`;
    const others = C.filter((c) => c !== cls).map((c) => {
      const os = GUIDE.classes[c].stages[s];
      const t = titleOf(c, s);
      return `<div><b>${c}${t ? ` · ${t}` : ""}</b>${os.spells.length
        ? `<span>${os.spells.map(([n]) => esc(n)).join(" · ")}</span>`
        : `<span class="none">자료에 나온 새 마법 없음</span>`}</div>`;
    }).join("");
    $("b-today").innerHTML = `
      <div class="th">
        <div class="th-top"><h2 class="th-name"><span class="me-seal" aria-hidden="true">鳳</span>${cls} · ${S[s]}${title ? ` <em>${title}${unsure}</em>` : ""}</h2>
          <button class="btn small" type="button" data-me-open>내 캐릭터 바꾸기</button></div>
        <ol class="sv-track" aria-label="${cls} 승급 단계 (누르면 그 단계로 바뀌어요)">${trackHtml(cls, s)}</ol>
        <p class="hero-sub">${esc(g.label)} · ${esc(g.exp)} · ${esc(k.role)}</p>
      </div>
      <h3 class="sec" id="t-todo">${T.head.text}</h3>${T.head.sub ? `<p class="sub">${T.head.sub}</p>` : ""}
      ${checklist()}
      ${block(T.notice)}
      <div class="folds">${rewardFold()}${T.folds.filter((f) => f.id !== "route").map(foldBox).join("")}</div>
      <h3 class="sec" id="t-goal">지금 단계 목표</h3>
      <p class="sub">${cls} ${S[s]}${title ? ` · ${title}` : ""} 기준이에요. 위 단계 표시줄을 누르면 다른 단계로 바뀌어요.</p>
      <div class="panels">
        <div class="panel wide"><h3>${g.next ? "다음 승급 조건" : "지금 마지막 단계"}</h3><p class="para">${next}</p></div>
        <div class="panel"><h3>갈 사냥터</h3>${list(g.grounds)}${tipRow ? `<div class="tips"><b>유저들이 꼽은 곳</b>${tipRow.c[1]}</div>` : ""}${discRow ? `<div class="tips"><b>#${cls} 채널에서</b>${discRow.c[1]}</div>` : ""}</div>
        <div class="panel mine"><h3>${cls} 마법 <small>${S[s]}${title ? ` · ${title}` : ""}</small></h3>${spellBody}${ks.tip ? `<p class="tip">${ks.tip}</p>` : ""}
          <button class="linkbtn" type="button" data-tab-go="k-class">${cls} 직업 페이지 →</button></div>
        <div class="panel wide"><h3>맞출 장비</h3>${ks.gear.length ? `<h4>${cls}</h4>${list(ks.gear)}` : ""}<h4>모든 직업</h4>${list(g.gear)}
          <button class="linkbtn" type="button" data-where-go="gearorder">단계별 장비 순서 표 →</button></div>
        <div class="panel"><h3>이 단계 요약</h3>${list(g.how)}</div>
        <div class="panel"><h3>하루 한 번 · 파티</h3>${list(g.daily)}</div>
      </div>
      <div class="folds">${foldBox(T.folds.find((f) => f.id === "route"))}</div>
      <h3 class="sec" id="t-next">다음 단계 미리보기</h3>
      ${nextPreview()}
      <h3 class="sec" id="t-news">최근 바뀐 것</h3>
      ${newsMini()}
      <h3 class="sec">먼저 볼 영상</h3>
      <p class="sub">${cls} ${S[s]} 기준이에요. 누르면 자료실 영상 도감에서 그 영상을 펼쳐요. 영상 뒤에 바뀐 내용은 위 글과 「패치 기록」을 따르세요.</p>
      ${pickRow(picksFor(s, cls))}
      <details class="others"><summary>다른 직업은 ${S[s]}에 무엇을 배우나요</summary><div class="others-list">${others}</div></details>`;
  }

  /* ---------- 입문 코스 ---------- */
  function renderIntro() {
    const steps = CONTENT.intro, n = state.introStep, st = steps[n - 1], prev = steps[n - 2], next = steps[n];
    $("b-intro").innerHTML = `
      <div class="sec-head"><p class="eyebrow">입문 코스 · 처음 한 번, 순서대로 (${n} / ${steps.length})</p><h2>${CIRC[n]} ${st.title}</h2></div>
      <ol class="steps-nav" aria-label="입문 코스 단계">${steps.map((x) => `<li class="${x.id < n ? "past" : x.id === n ? "now" : ""}"><button type="button" data-nav="intro-${x.id}" aria-label="${x.id}단계 ${x.title}"${x.id === n ? ' aria-current="step"' : ""}><span class="sn">${CIRC[x.id]}</span><span class="st">${x.title}</span></button></li>`).join("")}</ol>
      ${n === 1 ? `<p class="lead">${INTRO_LEAD}</p>` : ""}
      ${blocks(st.blocks, true)}
      <div class="step-pager">${prev ? `<button class="btn" type="button" data-nav="intro-${n - 1}">← ${CIRC[n - 1]} ${prev.title}</button>` : "<span></span>"}${next
        ? `<button class="btn primary" type="button" data-nav="intro-${n + 1}">다음: ${CIRC[n + 1]} ${next.title} →</button>`
        : `<button class="btn primary" type="button" data-nav="today">「오늘」로 가기 →</button>`}</div>`;
  }

  /* ---------- 백과 ---------- */
  function cardSum(c) {
    if (!c.w) return c.sum || "";
    const npc = bare(c.w.npc), at = bare(c.w.where);
    if (npc === "자료에 없음" && at === "자료에 없음") return "받는 곳은 자료에 없어요";
    return [npc, at].filter((x) => x && x !== "자료에 없음").join(" · ");
  }
  function kbCard(c) {
    const open = state.kbOpen.has(c.key);
    const nd = c.w && c.w.sure === "자료에 없음" ? `<span class="wb wb-none">자료에 없음</span>` : "";
    return `<details class="kc ${hitCls(c)}" id="k-${c.key}" data-k="${c.key}"${open ? " open" : ""}>
      <summary><span class="kc-h"><span class="kc-t">${c.title}</span><span class="kc-s">${esc(cardSum(c))}</span></span><span class="kc-tags">${hitBadge(c)}${c.w ? sureBadge(c.w) : ""}${nd}</span></summary>
      <div class="kc-b">${open ? kbBody(c) : ""}</div></details>`;
  }
  function kbBody(c) {
    const out = [];
    const cs = CHECK_OF[c.key] || [];
    if (cs.length) out.push(`<div class="kc-lede"><b>「오늘」 체크리스트에서</b>${cs.map((x) => `<div>${x.text}</div>`).join("")}</div>`);
    if (c.w) {
      const w = c.w;
      const rows = [["받는 NPC", noData(w.npc)], ["위치", noData(w.where)], ["가는 길·하는 법", w.how || `<span class="wh-nodata">자료에 없음</span>`], ["조건", w.cond || "—"]];
      if (c.key === "tb") {
        const t = WHERE_BY[CONTENT.stageTb[state.stage]];
        if (t) rows.push([`${S[state.stage]} 토벌대장`, `${t.npc} · ${t.where}`]);
      }
      if (w.reset) rows.push(["초기화", w.reset]);
      rows.push(["확실도", sureCell(w)]);
      out.push(`<dl class="kc-facts">${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>`);
      if (w.conflict) out.push(`<div class="kc-box diff"><b>자료끼리 다른 점</b>${w.conflict}</div>`);
      if (w.detail) out.push(`<div class="kc-box"><b>더 알아 둘 것</b>${w.detail}</div>`);
    }
    if (c.once) {
      out.push(`<h4 class="kc-k">한 번만 하는 퀘스트 · ${esc(c.once.note)}</h4><dl class="kc-facts">${c.once.head.map((h, i) => `<dt>${h}</dt><dd>${c.once.c[i]}</dd>`).join("")}</dl>`);
    }
    if (c.blocks.length) out.push((c.w ? `<h4 class="kc-k">하는 법 · 자세히</h4>` : "") + blocks(c.blocks));
    if (c.faq.length) {
      out.push(`<h4 class="kc-k">묻고 답하기 ${c.faq.length}개</h4><div class="kc-qa">${c.faq.map((i) => faqItem(CONTENT.faq[i], "", false, `kq-${c.key}-`)).join("")}</div>`);
    }
    const rel = [];
    if (c.guides.length) rel.push(["디스코드 공략", c.guides.map((id) => `<a href="#g${id}" data-guide-go="${id}">${GUIDE_BY_ID[id].title}</a>`)]);
    if (c.videos.length) rel.push(["영상", c.videos.map((id) => `<a href="#${id}" data-jump>${esc(byId[id].title)}</a>`)]);
    if (c.rel.length) rel.push(["관련 카드", c.rel.map((k) => `<a href="#k-${k}" data-where-go="${k}">${KB_BY[k].title}</a>`)]);
    if (c.w && c.w.src) rel.push(["출처", [c.w.src]]);
    if (rel.length) out.push(`<div class="kc-rel">${rel.map(([k, v]) => `<div class="rl"><span class="rk">${k}</span><span class="rv">${v.map((x) => `<span>${x}</span>`).join("")}</span></div>`).join("")}</div>`);
    return out.join("");
  }
  function renderKb() {
    if (state.kbClass) return renderClassPage(state.kbClass);
    const counts = {};
    KB.forEach((c) => { counts[c.group] = (counts[c.group] || 0) + 1; });
    counts.class = (counts.class || 0) + C.length;
    const g = state.kbGroup;
    const chips = [["all", "전체", KB.length + C.length], ...CONTENT.kbGroups.map(([k, n]) => [k, n, counts[k] || 0])]
      .map(([k, n, c]) => `<button class="chip" type="button" data-nav="kb-${k}" aria-pressed="${k === g}">${n}<span class="n">${c}</span></button>`).join("");
    const secs = CONTENT.kbGroups.filter(([k]) => g === "all" || g === k).map(([k, n]) => {
      const cs = KB.filter((c) => c.group === k);
      const note = CONTENT.kbNotes[k];
      const classes = k === "class" ? `<div class="kc-classes">${C.map((c) => `<button class="kc-cls" type="button" data-tab-go="k-class-${SLUG[c]}"><b>${c === state.cls ? `<span class="me-seal" aria-hidden="true">鳳</span>` : ""}${c} 직업 페이지</b><span>${esc(GUIDE.classes[c].role)}${c === state.cls ? " · 내 직업" : ""}</span></button>`).join("")}</div>` : "";
      return `<section class="kb-sec" id="kbs-${k}" aria-label="${n}"><h3 class="sec">${n} <small>${cs.length + (k === "class" ? C.length : 0)}개</small></h3>${note ? `<p class="kb-note">${note}</p>` : ""}${classes}${cs.map(kbCard).join("")}</section>`;
    }).join("");
    $("b-kb").innerHTML = `<div class="sec-head"><h2>백과</h2><p>주제 하나를 카드 한 장에 모았어요. 받는 NPC·위치·가는 길·조건·보상·하는 법과, 그 주제의 질문·디스코드 공략·영상이 카드 안에 있어요. 카드를 누르면 펼쳐져요.</p></div>
      <div class="chips multi" id="kb-chips" role="group" aria-label="묶음">${chips}</div>${secs}`;
  }

  function discStages(t) {
    const rows = t.rows.map((r) => {
      const now = stHit(r);
      const [label, ...cells] = r.c;
      const body = cells.map((c, i) => `<dt>${esc(plain(t.head[i + 1]))}</dt><dd>${c}</dd>`).join("");
      return `<details class="more ds${now ? " now" : ""}"${now ? " open" : ""}><summary><span>${label}</span>${now ? `<span class="hit now">지금 단계</span>` : ""}</summary><div class="more-b"><dl class="ds-dl">${body}</dl></div></details>`;
    }).join("");
    return `<div class="disc-stages">${rows}</div>${t.note ? `<p class="tnote">${t.note}</p>` : ""}`;
  }
  function discView(cls) {
    const d = CONTENT.classDisc[cls];
    if (!d) return "";
    return `<section class="disc" id="disc" aria-labelledby="disc-h">
      <h3 class="sec" id="disc-h">디스코드 직업 채널에서 모은 것</h3>
      <p class="sub">#${cls} 채널(11-01~11-30) 대화를 모았어요. 많이 나온 말과 한 사람 말을 나눠 적었고, 공지와 다르면 공지를 따랐어요. 엇갈리는 수치는 ${chip("check", "확인 필요")}로 표시했어요.</p>
      <h4 class="disc-k">한눈에</h4>
      ${block(d[0])}
      <h4 class="disc-k">승급 단계별 운용 <small>고른 단계(${S[state.stage]})를 펼쳐 두었어요</small></h4>
      ${discStages(d[1])}
      <div class="disc-more">${blocks(d.slice(2))}</div>
    </section>`;
  }
  function renderClassPage(cls) {
    const k = GUIDE.classes[cls];
    const tlItem = (ks, i) => {
      const cls2 = i < state.stage ? "past" : i === state.stage ? "now" : "";
      const t = k.titles[i];
      const body = [
        `<h4>새 마법</h4>`,
        ks.spells.length ? spells(ks.spells) : `<p class="note">${ks.note || esc(noSpell(cls, i))}</p>`,
        ks.tip ? `<p class="tip">${ks.tip}</p>` : "",
        ks.gear.length ? `<h4>장비</h4>${list(ks.gear)}` : "",
      ].join("");
      return `<li class="tl ${cls2}">
        <div class="tl-k"><span class="s">${S[i]}</span><b>${t || (i === 0 ? "승급 전" : "칭호 없음")}</b>${i === state.stage && cls === state.cls ? "<em>지금</em>" : ""}</div>
        <div class="tl-b">${body}</div>
      </li>`;
    };
    const s0 = state.stage;
    const past = k.stages.map(tlItem).filter((_, i) => i < s0);
    const near = k.stages.map(tlItem).filter((_, i) => i === s0 || i === s0 + 1);
    const later = k.stages.map(tlItem).filter((_, i) => i > s0 + 1);
    const timeline = (past.length ? `<li class="tl-fold">${fold("지난 단계", past.length, `<ol class="timeline">${past.join("")}</ol>`)}</li>` : "")
      + near.join("")
      + (later.length ? `<li class="tl-fold">${fold("이후 단계", later.length, `<ol class="timeline">${later.join("")}</ol>`)}</li>` : "");
    const videoPicks = CLASS_VIDEOS.map((id, i) => ({
      id,
      why: i < 2 ? k.picks[i] : id === "wYOEp9sTzI8" ? "2~4차 새 마법과 승급 조건" : id === "J_bcvfiHu2I" ? k.picks[5] : id === "vQQO3bMAWB0" ? "5차 마법 새 이름과 연출" : "강화하면 오르는 공격력",
    }));
    const unsureNote = k.unsure.length ? ` <span class="note">「?」 칭호는 공지에 없어 채팅·글에서 확인한 이름이에요.</span>` : "";
    const guides = GUIDES.filter((g) => g.cat === "직업:" + cls);
    const mine = cls === state.cls;
    $("b-kb").innerHTML = `
      <div class="cls-head"><button class="btn small" type="button" data-nav="kb-class">← 백과 › 직업</button>
        <div class="chips" role="group" aria-label="직업 페이지">${C.map((c) => `<button class="chip" type="button" data-nav="k-class-${SLUG[c]}" aria-pressed="${c === cls}">${c}${c === state.cls ? " · 내 직업" : ""}</button>`).join("")}</div></div>
      <div class="hero">
        <div class="hero-top"><h2>${cls}</h2><span class="exp">${esc(k.role)}</span></div>
        <p class="hero-sub">주 능력치 <b>${esc(k.stat)}</b> · 무기 <b>${esc(k.weapon)}</b> · ${mine ? "내 직업이에요. 위쪽 「내 캐릭터」에서 바꿔요" : `<button class="linkbtn" type="button" data-cls="${cls}" style="margin:0">${cls}${ro(cls)} 내 직업 바꾸기</button>`}</p>
        <ol class="sv-track sv-track--class" aria-label="승급 칭호">${trackHtml(cls, state.stage)}</ol>
        <p class="intro">${k.intro}${unsureNote}</p>
      </div>
      <h3 class="sec">지금 단계와 다음 단계</h3>
      <p class="sub">${S[state.stage]}${titleOf(cls, state.stage) ? ` · ${titleOf(cls, state.stage)}` : ""}와 다음 단계만 펼쳐 두었어요. 위 칭호를 누르면 단계가 바뀌어요.</p>
      <ol class="timeline">${timeline}</ol>
      <h3 class="sec">${cls} 기본기</h3>
      <div class="panels">
        <div class="panel wide mine"><h3>꼭 알아 둘 원리</h3>${list(k.mech)}</div>
        <div class="panel wide"><h3>승급 단계가 안 정해진 마법</h3>${spells(k.loose)}</div>
      </div>
      ${discView(cls)}
      <h3 class="sec">${cls} 더 알아보기</h3>
      ${blocks(CONTENT.classExtra[cls])}
      <p class="tnote">네 직업 칭호 비교와 일격 필살 발동률은 <a href="#k-classcommon" data-where-go="classcommon">직업 공통 카드</a>, 선풍각은 <a href="#k-sorim" data-where-go="sorim">소림사·선풍각 카드</a>에 있어요.</p>
      ${guides.length ? `<h3 class="sec">${cls} 디스코드 공략</h3><ul class="ul">${guides.map((g) => `<li><a href="#g${g.id}" data-guide-go="${g.id}">${g.title}</a> <span class="note">${esc(plain(g.summary))}</span></li>`).join("")}</ul>` : ""}
      <h3 class="sec">${cls} 영상</h3>
      <p class="sub">직업 마법을 다룬 영상이에요. 누르면 자료실 영상 도감에서 펼쳐요.</p>
      ${pickRow(videoPicks, cls)}`;
  }

  /* ---------- 자료실 ---------- */
  function renderLib() {
    $("lib-tabs").innerHTML = LIBS.map(([k, n]) =>
      `<button class="subtab" type="button" role="tab" id="lt-${k}" data-nav="lib-${k}" aria-selected="${k === state.lib}" aria-controls="ls-${k}" tabindex="${k === state.lib ? 0 : -1}">${n}</button>`).join("");
    LIBS.forEach(([k]) => { $("ls-" + k).hidden = k !== state.lib; });
    ({ guides: renderGuides, videos: renderVideos, faq: renderFaq, words: renderWords, news: renderNews })[state.lib]();
  }
  function faqItem(f, qRaw, open, pre) {
    return `<details class="qa ${hitCls(f)}" id="${pre}${f.i}"${open ? " open" : ""}>
      <summary><span>${highlight(f.q, qRaw)}</span>${hitBadge(f)}</summary>
      <div class="qa-a">${highlight(f.a, qRaw)}</div>
    </details>`;
  }
  function renderFaq() {
    const q = state.faqQ.trim().toLowerCase();
    const topics = CONTENT.faqTopics;
    $("faq-chips").innerHTML = ["전체", ...topics].map((t) => {
      const n = t === "전체" ? CONTENT.faq.length : CONTENT.faq.filter((f) => f.topic === t).length;
      return `<button class="chip" type="button" data-faq-topic="${t}" aria-pressed="${t === state.faqTopic}">${t}<span class="n">${n}</span></button>`;
    }).join("");
    const items = CONTENT.faq.filter((f) => (q || state.faqTopic === "전체" || f.topic === state.faqTopic) && (!q || f.search.includes(q)));
    const qRaw = state.faqQ.trim();
    const html = topics.map((t) => {
      let group = items.filter((f) => f.topic === t);
      if (!group.length) return "";
      const rank = (f) => (clsHit(f) ? 0 : stHit(f) ? 1 : stOut(f) ? 3 : 2);
      group = group.slice().sort((a, b) => rank(a) - rank(b));
      return `<h3 class="sec">${t}</h3>${group.map((f) => faqItem(f, qRaw, !!q, "faq-")).join("")}`;
    }).join("");
    $("faq-list").innerHTML = html || `<p class="empty">"${esc(qRaw)}"에 맞는 질문이 없어요. 다른 낱말로 찾거나 위 전체 검색을 써 보세요.</p>`;
    $("faq-count").textContent = q ? `"${qRaw}" 검색 결과 ${items.length}개` : `질문 ${items.length}개 · 누르면 답이 펼쳐져요`;
    const open = CONTENT.faqOpen.filter((t) => !q || plain(t).toLowerCase().includes(q));
    $("faq-open").innerHTML = open.length && (q || state.faqTopic === "전체")
      ? `<details class="more"${q ? " open" : ""}><summary><span>아직 답을 못 찾은 질문 ${open.length}개</span></summary><div class="more-b"><p class="sub">#질문게시판에 여러 번 올라왔지만 답이 없거나 엉뚱했던 질문이에요. 게임 안이나 디스코드에서 직접 확인해 보세요.</p><ul class="ul">${open.map((t) => `<li>${highlight(t, qRaw)}</li>`).join("")}</ul></div></details>`
      : "";
  }

  const catLabel = (c) => (c.startsWith("직업:") ? c.slice(3) + " 직업" : c);
  function guideMatch(g, q) {
    if (state.gCat !== "전체" && g.cat !== state.gCat) return false;
    if (state.gLevel !== "전체" && g.level !== state.gLevel) return false;
    if (state.gMine && g.cls && !g.cls.includes(state.cls)) return false;
    if (state.gFresh && g.stale) return false;
    return !q || (g.search || "").includes(q);
  }
  function guideCard(g, qRaw) {
    const tags = [
      `<span class="gtag cat">${esc(catLabel(g.cat))}</span>`,
      `<span class="gtag">${g.level}</span>`,
      g.stage !== "전체" ? `<span class="gtag">${esc(g.stage)}</span>` : "",
      g.stale ? `<span class="gtag old">지난 내용</span>` : "",
      hitBadge(g),
    ].join("");
    const sum = state.gSum.has(g.id);
    const nc = g.raw.c.length;
    return `<details class="more gd ${hitCls(g)}${g.stale ? " stale" : ""}" id="g${g.id}" data-gid="${g.id}"${state.gOpen.has(g.id) ? " open" : ""}>
      <summary><span class="gd-h">
        <span class="gd-t">${highlight(g.title, qRaw)}</span>
        <span class="gd-meta">글: ${g.who} · <span class="date">${g.date.replace(/-/g, ".")}</span>${nc ? ` · 댓글 ${nc}` : ""}${g.pick ? ` · <span class="pickm">처음이면 추천</span>` : ""}</span>
        <span class="gd-tags">${tags}</span>
        <span class="gd-sum">${highlight(g.summary, qRaw)}</span>
      </span><span class="gd-open" aria-hidden="true"></span></summary>
      <div class="more-b gd-b">
        ${g.stale ? `<div class="gd-stale"><b>지난 내용</b>${g.stale}</div>` : ""}
        ${g.fixes.length ? `<div class="gd-fix"><div class="k">바뀐 점·정정<small>아래 원문보다 이쪽이 최신이에요</small></div><ul>${g.fixes.map((f) => `<li>${highlight(f, qRaw)}</li>`).join("")}</ul></div>` : ""}
        <div class="gd-view" role="group" aria-label="보기 방식"><button type="button" data-gview="raw" aria-pressed="${!sum}">원문</button><button type="button" data-gview="sum" aria-pressed="${sum}">요점 정리</button></div>
        <div class="gd-pane" data-pane="raw"${sum ? " hidden" : ""}>${rawView(g, qRaw)}</div>
        <div class="gd-pane" data-pane="sum"${sum ? "" : " hidden"}>
          ${g.imageOnly ? `<p class="gd-note">원문은 이미지였고, 이미지를 글로 옮겼어요.</p>` : ""}
          <div class="gd-body">${highlight(g.body, qRaw)}</div>
        </div>
        <p class="gd-src"><a href="${g.url}" target="_blank" rel="noopener noreferrer">디스코드에서 원문 보기 ↗</a><small>공식 디스코드 서버에 들어가 있어야 열려요.</small></p>
      </div>
    </details>`;
  }
  /* 원문: 디스코드 글을 고치지 않고 옮긴 것(빌드 때 이스케이프·링크 처리를 끝낸 HTML). 이미지는 그린 뒤 src를 채워요. */
  const WHO_CLS = { "운영진": "staff", "글쓴이": "op", "유저": "user" };
  const RAW_CUT = 10, RAW_SHOW = 5;
  const rawHit = (m, q) => !!q && plain(m.h).toLowerCase().includes(q);
  const rawComment = (m, qRaw) => `<li class="rw-c" tabindex="-1"><p class="rw-meta"><span class="rw-who w-${WHO_CLS[m.w]}">${m.w}</span><span class="date">${m.d}</span></p>${highlight(m.h, qRaw)}</li>`;
  function rawView(g, qRaw) {
    const r = g.raw, q = qRaw.toLowerCase(), n = r.c.length;
    const lost = r.lost === 1 ? "처음 올린 본문 메시지는 남아 있지 않아요(지워진 것으로 보여요). 글쓴이가 이어서 올린 메시지를 본문 자리에 옮겼어요."
      : r.lost === 2 ? "처음 올린 본문은 디스코드에서 지워져서 남아 있지 않아요. 남은 댓글만 옮겼어요." : "";
    const cut = n > RAW_CUT && !state.gMore.has(g.id) && !r.c.slice(RAW_SHOW).some((m) => rawHit(m, q));
    const shown = cut ? r.c.slice(0, RAW_SHOW) : r.c;
    return (lost ? `<p class="rw-note">${lost}</p>` : "")
      + (r.b ? `<div class="rw-q">${highlight(r.b.h, qRaw)}</div>` : "")
      + (n ? `<details class="rw-cm" data-gcm="${g.id}"${state.gCmShut.has(g.id) ? "" : " open"}><summary>댓글 ${n}개</summary>
        <ol class="rw-list">${shown.map((m) => rawComment(m, qRaw)).join("")}</ol>${cut ? `<button class="btn small rw-more" type="button" data-gmore="${g.id}">댓글 ${n - RAW_SHOW}개 더 보기</button>` : ""}</details>`
        : `<p class="rw-note">댓글은 없어요.</p>`);
  }
  function fillImgs(root) {
    root.querySelectorAll("img[data-img]:not([src])").forEach((im) => {
      const src = CONTENT.guideImg[im.dataset.img];
      if (src) im.src = src;
    });
  }
  let zoomFrom = null;
  function openZoom(btn) {
    const src = CONTENT.guideImg[btn.dataset.zoom];
    const im = btn.querySelector("img");
    if (!src || !im) return;
    closeTerm();
    const pic = $("lb-img");
    pic.src = src;
    pic.width = Number(im.getAttribute("width"));
    pic.height = Number(im.getAttribute("height"));
    $("lb").hidden = false;
    $("lb-in").scrollTo(0, 0);
    document.documentElement.classList.add("lb-on");
    zoomFrom = btn;
    $("lb-x").focus({ preventScroll: true });
  }
  function closeZoom() {
    if ($("lb").hidden) return;
    $("lb").hidden = true;
    $("lb-img").removeAttribute("src");
    document.documentElement.classList.remove("lb-on");
    if (zoomFrom && document.contains(zoomFrom)) zoomFrom.focus({ preventScroll: true });
    zoomFrom = null;
  }
  function renderGuides() {
    const picks = GUIDES.filter((g) => g.pick);
    $("g-picks").innerHTML = `<h3 class="sec">처음이면 이것부터</h3>
      <p class="sub">처음 하는 분께 특히 도움이 되는 글 ${picks.length}개예요. 누르면 아래 목록에서 펼쳐져요.</p>
      <div class="gpicks">${picks.map((g) => `<button class="gpick ${clsHit(g) ? "mine" : ""}" type="button" data-guide-go="${g.id}" data-here>
        <span class="gp-cat">${esc(catLabel(g.cat))}</span><b>${g.title}</b><span class="gp-sum">${esc(plain(g.summary))}</span>
        <span class="gp-meta">${g.level} · 글: ${g.who}${g.stale ? " · 지난 내용" : ""}</span></button>`).join("")}</div>`;
    $("g-cats").innerHTML = ["전체", ...CONTENT.guideCats].map((c) => {
      const n = c === "전체" ? GUIDES.length : GUIDES.filter((g) => g.cat === c).length;
      return `<button class="chip" type="button" data-g-cat="${c}" aria-pressed="${c === state.gCat}">${c === "전체" ? "모든 분류" : esc(catLabel(c))}<span class="n">${n}</span></button>`;
    }).join("");
    $("g-levels").innerHTML = ["전체", ...CONTENT.guideLevels].map((l) => {
      const n = l === "전체" ? GUIDES.length : GUIDES.filter((g) => g.level === l).length;
      return `<button class="chip" type="button" data-g-level="${l}" aria-pressed="${l === state.gLevel}">${l === "전체" ? "모든 대상" : l}<span class="n">${n}</span></button>`;
    }).join("");
    $("g-mine").textContent = `직업 글은 ${state.cls}만`;
    $("g-mine").setAttribute("aria-pressed", String(state.gMine));
    $("g-fresh").setAttribute("aria-pressed", String(state.gFresh));
    const q = state.gQ.trim().toLowerCase();
    const qRaw = state.gQ.trim();
    const items = GUIDES.filter((g) => guideMatch(g, q));
    const html = CONTENT.guideCats.map((c) => {
      const group = items.filter((g) => g.cat === c);
      if (!group.length) return "";
      return `<h3 class="sec">${esc(catLabel(c))}<small>${group.length}개</small></h3>${group.map((g) => guideCard(g, qRaw)).join("")}`;
    }).join("");
    $("g-list").innerHTML = html || `<p class="empty">${qRaw ? `"${esc(qRaw)}"에 맞는 공략이 없어요.` : "이 조건에 맞는 공략이 없어요."} 분류·대상을 '모든'으로 바꾸거나 다른 낱말로 찾아보세요.</p>`;
    fillImgs($("g-list"));
    const stale = items.filter((g) => g.stale).length;
    $("g-count").textContent = `${qRaw ? `"${qRaw}" 검색 결과 ` : ""}공략 ${items.length}개${stale ? ` · 지난 내용 ${stale}개 포함` : ""} · 누르면 펼쳐져요`;
  }
  function openGuide(id) {
    const g = GUIDE_BY_ID[id];
    if (!g) return false;
    closeTerm();
    state.view = "lib";
    state.lib = "guides";
    if (!guideMatch(g, state.gQ.trim().toLowerCase())) {
      state.gQ = ""; $("g-q").value = "";
      state.gCat = "전체"; state.gLevel = "전체";
      if (state.gMine && g.cls && !g.cls.includes(state.cls)) state.gMine = false;
      if (g.stale) state.gFresh = false;
    }
    state.gOpen.add(id);
    renderView();
    setHash("g" + id);
    const el = document.getElementById("g" + id);
    if (el) { el.scrollIntoView({ behavior: "auto", block: "start" }); flash(el); }
    return true;
  }

  function renderWords() {
    const q = state.wordQ.trim().toLowerCase();
    const qRaw = state.wordQ.trim();
    const items = CONTENT.words.filter((w) => !q || w.search.includes(q));
    const html = CONTENT.wordGroups.map((g) => {
      const group = items.filter((w) => w.group === g);
      if (!group.length) return "";
      return `<h3 class="sec">${g}</h3><dl class="words">${group.map((w) => `<div class="word" id="w-${w.i}">
          <dt>${highlight(esc(w.term), qRaw)}</dt><dd>${highlight(w.text, qRaw)}</dd>
          ${w.aka.length ? `<div class="aka">비슷한 말 · ${highlight(esc(w.aka.join(", ")), qRaw)}</div>` : ""}
        </div>`).join("")}</dl>`;
    }).join("");
    $("word-list").innerHTML = html || `<p class="empty">"${esc(qRaw)}"는 사전에 없어요. 「질문 모음」이나 위 전체 검색에서 찾아보세요.</p>`;
    $("word-count").textContent = q ? `"${qRaw}" 검색 결과 ${items.length}개` : `용어 ${items.length}개`;
  }

  function renderNews() {
    const timeline = CONTENT.news.map(([d, items]) =>
      `<li id="n-${d}"><span class="d">${d.replace("-", ".")}</span><ul>${items.map((t) => `<li>${t}</li>`).join("")}</ul></li>`
    ).join("");
    $("b-news").innerHTML = `
      <h3 class="sec">날짜별 패치</h3>
      <p class="sub">최근 것이 위에 있어요. 모두 운영진 공지·패치노트 기준이에요. ${chip("notice", "공지")}</p>
      <ol class="news">${timeline}</ol>
      ${blocks(CONTENT.newsBlocks)}`;
  }

  /* ---------- 영상 도감 ---------- */
  const inStage = (d) => d.range && d.range[0] <= state.stage && state.stage <= d.range[1];
  function baseSet() {
    return state.mine ? DATA.filter(inStage) : DATA;
  }
  function renderChips() {
    const base = baseSet();
    const counts = Object.fromEntries(CATS.map((c) => [c, c === "전체" ? base.length : base.filter((d) => d.cat === c).length]));
    $("chips").innerHTML = CATS.map((c) =>
      `<button class="chip" type="button" data-cat="${c}" aria-pressed="${c === state.cat}">${c}<span class="n">${counts[c]}</span></button>`
    ).join("");
  }
  function visible() {
    const q = state.q.trim().toLowerCase();
    return baseSet()
      .filter((d) => (state.cat === "전체" || d.cat === state.cat) && (!q || d.search.includes(q)))
      .sort((a, b) => (state.newest ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));
  }
  function cardHtml(d) {
    const q = state.q.trim();
    const ql = q.toLowerCase();
    const other = d.bullets.filter((b) => b.cls && b.cls !== state.cls);
    const showOther = state.others.has(d.id) || (ql && other.some((b) => bulletText(b).includes(ql)));
    const shown = showOther ? d.bullets : d.bullets.filter((b) => !b.cls || b.cls === state.cls);
    const isOpen = state.all || state.open.has(d.id) || (ql && shown.some((b) => bulletText(b).includes(ql)));
    const stageCls = d.stage === "종료" ? "stage done" : "stage";
    const bullets = shown.map((b) =>
      `<li>${highlight(b.text, q)}${b.sub.length ? `<ul>${b.sub.map((s) => `<li>${highlight(s, q)}</li>`).join("")}</ul>` : ""}</li>`
    ).join("");
    const moreBtn = other.length
      ? `<button class="linkbtn" type="button" data-others="${d.id}">${showOther ? `${state.cls} 내용만 보기` : `다른 직업 내용도 보기 · ${other.length}`}</button>`
      : "";
    return `<article class="card" id="${d.id}">
      <a class="thumb" href="${ytUrl(d.id)}" target="_blank" rel="noopener" aria-label="${esc(d.title)} 유튜브에서 보기">
        <img src="${d.thumb}" alt="" loading="lazy"><span class="play">▶ 보기</span>
      </a>
      <div class="body">
        <div class="meta">
          <span class="date">${short(d.date)}</span>
          <span class="cat">${d.cat}</span>
          ${d.stage ? `<span class="${stageCls}">${esc(d.stage)}</span>` : ""}
        </div>
        <h3>${highlight(esc(d.title), q)}</h3>
        <p class="lede">${highlight(esc(d.lede), q)}</p>
        <div class="actions">
          <button class="btn toggle" type="button" data-toggle="${d.id}" aria-expanded="${isOpen}" aria-controls="d-${d.id}">${isOpen ? "접기" : "자세히 보기"} · ${shown.length}</button>
          <a class="btn yt" href="${ytUrl(d.id)}" target="_blank" rel="noopener">유튜브에서 보기 ↗</a>
        </div>
      </div>
      <div class="detail" id="d-${d.id}" ${isOpen ? "" : "hidden"}><ul>${bullets}</ul>${moreBtn}</div>
    </article>`;
  }
  function renderVideos() {
    renderChips();
    const items = visible();
    const hiddenGeneral = state.mine ? DATA.filter((d) => !d.range).length : 0;
    $("list").innerHTML = items.length
      ? items.map(cardHtml).join("")
      : `<p class="empty">${state.q ? `"${esc(state.q)}"에 맞는 영상이 없어요. 다른 낱말로 찾아보거나` : "이 조건에 맞는 영상이 없어요."} 분류를 '전체'로 바꾸거나 '${S[state.stage]} 영상만'을 꺼 보세요.</p>`;
    $("count").textContent = `${state.cat} 영상 ${items.length}개 · ${state.newest ? "최신순" : "오래된순"}${hiddenGeneral ? ` · 단계와 상관없는 영상 ${hiddenGeneral}개는 숨겼어요` : ""}`;
    $("sort").textContent = state.newest ? "최신순" : "오래된순";
    $("expand").textContent = state.all ? "모두 접기" : "모두 펼치기";
    $("mine").textContent = `${S[state.stage]} 영상만`;
    $("mine").setAttribute("aria-pressed", String(state.mine));
  }
  function jumpTo(id) {
    const d = byId[id];
    if (!d) return false;
    closeTerm();
    state.view = "lib";
    state.lib = "videos";
    state.cat = "전체";
    state.q = "";
    $("q").value = "";
    if (state.mine && !inStage(d)) state.mine = false;
    state.open.add(id);
    renderView();
    setHash(id);
    const el = document.getElementById(id);
    if (el) { el.scrollIntoView({ behavior: "auto", block: "start" }); flash(el); }
    return true;
  }
  function openFaq(i) {
    state.view = "lib";
    state.lib = "faq";
    state.faqQ = ""; $("faq-q").value = "";
    state.faqTopic = "전체";
    renderView();
    setHash("faq-" + i);
    const el = $("faq-" + i);
    if (el) { el.open = true; el.scrollIntoView({ behavior: "auto", block: "start" }); flash(el); }
    return true;
  }
  function openWordAt(i) {
    state.view = "lib";
    state.lib = "words";
    state.wordQ = ""; $("word-q").value = "";
    renderView();
    setHash("w-" + i);
    const el = $("w-" + i);
    if (el) { el.scrollIntoView({ behavior: "auto", block: "start" }); flash(el); }
    return true;
  }

  /* ---------- 전체 검색 ---------- */
  const SR_TYPES = [["kb", "백과"], ["intro", "입문 코스"], ["today", "오늘"], ["faq", "질문"], ["words", "용어"], ["guides", "디스코드 공략"], ["videos", "영상"], ["news", "패치"]];
  const SR_NAME = Object.fromEntries(SR_TYPES);
  const SKIPK = new Set(["t", "key", "id", "tone", "min", "st", "cls", "arg", "list", "wide", "open", "g", "sec", "until", "group", "kind", "sure", "i", "search", "thumb", "url", "images", "imageOnly", "date", "range", "cat", "level", "stage", "pick", "who", "faq", "guides", "videos", "rel", "picks"]);
  function deepText(o, out) {
    out = out || [];
    if (o == null) return out;
    if (typeof o === "string") out.push(o);
    else if (Array.isArray(o)) o.forEach((x) => deepText(x, out));
    else if (typeof o === "object") for (const [k, v] of Object.entries(o)) if (!SKIPK.has(k)) deepText(v, out);
    return out;
  }
  const norm = (s) => s.toLowerCase().replace(/\s+/g, "");
  let INDEX = null;
  function buildIndex() {
    const out = [];
    const add = (type, kicker, title, parts, go) => {
      const text = bare(deepText(parts).join(" · "));
      const t = bare(title);
      out.push({ type, kicker, title: t, text, go, nt: norm(t), nx: norm(text) });
    };
    KB.forEach((c) => add("kb", GROUP_NAME[c.group], c.title, [c.sum, c.w, c.once, c.blocks, (CHECK_OF[c.key] || []).map((x) => x.text)], "k-" + c.key));
    C.forEach((cls) => add("kb", "직업", `${cls} 직업 페이지`, [GUIDE.classes[cls], CONTENT.classDisc[cls], CONTENT.classExtra[cls]], "k-class-" + SLUG[cls]));
    CONTENT.intro.forEach((st) => add("intro", "입문 코스", `${CIRC[st.id]} ${st.title}`, [st.blocks], "intro-" + st.id));
    const T = CONTENT.today;
    add("today", "오늘", "하루 1회 콘텐츠 보상", [T.reward], "today#fold-reward");
    T.folds.forEach((f) => add("today", "오늘", f.title, [f.blocks, f.id === "route" ? [CONTENT.route, T.groundTips] : []], "today#fold-" + f.id));
    CONTENT.faq.forEach((f) => add("faq", "질문 · " + f.topic, f.q, [f.a], "faq-" + f.i));
    CONTENT.words.forEach((w) => add("words", "용어 · " + w.group, w.term, [w.aka, w.text], "w-" + w.i));
    GUIDES.forEach((g) => add("guides", "디스코드 공략 · " + catLabel(g.cat), g.title, [g.summary, g.fixes, g.stale, g.body, g.raw.b ? g.raw.b.h : "", g.raw.c.map((m) => m.h)], "g" + g.id));
    DATA.forEach((d) => add("videos", "영상 · " + short(d.date), d.title, [d.lede, d.bullets.map((b) => [b.text, b.sub])], d.id));
    CONTENT.news.forEach(([d, items]) => add("news", "패치 기록", `${d.replace("-", ".")} 패치`, [items], "lib-news#n-" + d));
    let head = "패치 기록";
    CONTENT.newsBlocks.forEach((b) => {
      if (b.t === "h") { head = bare(b.text); return; }
      if (b.t === "table") b.rows.forEach((r) => add("news", "패치 기록 · " + head, r.c[0], [r.c.slice(1)], "lib-news" + (b.id ? "#" + b.id : "")));
      else add("news", "패치 기록", head, [b], "lib-news");
    });
    return out;
  }
  function qRe(q) {
    const cs = [...q.replace(/\s+/g, "")].map((c) => c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    return new RegExp(cs.join("\\s*"), "i");
  }
  function snippet(text, re) {
    const m = re.exec(text);
    if (!m) return esc(text.slice(0, 110)) + (text.length > 110 ? "…" : "");
    const a = Math.max(0, m.index - 40), b = Math.min(text.length, m.index + m[0].length + 80);
    return (a > 0 ? "…" : "") + esc(text.slice(a, m.index)) + "<mark>" + esc(m[0]) + "</mark>" + esc(text.slice(m.index + m[0].length, b)) + (b < text.length ? "…" : "");
  }
  function markTitle(t, re) {
    const m = re.exec(t);
    return m ? esc(t.slice(0, m.index)) + "<mark>" + esc(m[0]) + "</mark>" + esc(t.slice(m.index + m[0].length)) : esc(t);
  }
  function searchAll(q) {
    const nq = norm(q);
    if (!nq) return [];
    INDEX = INDEX || buildIndex();
    const order = Object.fromEntries(SR_TYPES.map(([t], i) => [t, i]));
    return INDEX.map((e, i) => ({ e, i, s: e.nt.includes(nq) ? 0 : e.nx.includes(nq) ? 1 : -1 }))
      .filter((x) => x.s >= 0)
      .sort((a, b) => order[a.e.type] - order[b.e.type] || a.s - b.s || a.i - b.i)
      .map((x) => x.e);
  }
  let lastResults = [];
  const SR_SHOW = 6;
  function renderSearch() {
    const q = state.sq.trim();
    const res = searchAll(q);
    lastResults = res;
    const re = qRe(q);
    const groups = SR_TYPES.map(([t, n]) => [t, n, res.filter((r) => r.type === t)]).filter(([, , a]) => a.length);
    $("b-search").innerHTML = `<div class="sec-head"><h2>"${esc(q)}" 검색 결과</h2><p>${res.length
      ? `${res.length}개를 찾았어요. 띄어쓰기는 무시하고, 낱말 일부만 맞아도 찾아요. 결과를 누르면 그 자리로 가고, 「검색 결과로 돌아가기」로 여기에 돌아와요.`
      : "찾는 내용이 없어요. 낱말을 줄이거나 다른 말로 찾아보세요(예: 용궁, 십억경, 남문행자)."}</p></div>
      ${groups.length ? `<div class="sr-jump">${groups.map(([t, n, a]) => `<button class="chip" type="button" data-sr-jump="${t}">${n}<span class="n">${a.length}</span></button>`).join("")}</div>` : ""}
      ${groups.map(([t, n, a]) => {
        const more = state.sMore.has(t);
        const shown = more ? a : a.slice(0, SR_SHOW);
        return `<section class="sr-grp" id="sr-${t}" aria-label="${n}"><h3 class="sec">${n} <small>${a.length}개</small></h3>
          ${shown.map((r) => `<button class="sr-item" type="button" data-sr="${res.indexOf(r)}"><span class="sk">${esc(r.kicker)}</span><b>${markTitle(r.title, re)}</b><span class="sn">${snippet(r.text, re)}</span></button>`).join("")}
          ${a.length > SR_SHOW && !more ? `<button class="btn small" type="button" data-sr-more="${t}">${n} ${a.length - SR_SHOW}개 더 보기</button>` : ""}</section>`;
      }).join("")}`;
  }
  let sqTimer = 0;
  function showSearch(keepScroll) {
    goSeq++;
    if (state.view !== "search") {
      state.preSearch = state.view === "pick" ? "today" : currentRoute();
      state.sMore.clear();
    }
    state.view = "search";
    state.back = null;
    renderView();
    if (!keepScroll) scrollTo({ top: 0, behavior: "auto" });
  }
  function endSearch() {
    const r = state.preSearch || "today";
    state.preSearch = null;
    go(r);
  }

  /* ---------- 메뉴 ---------- */
  const menuOf = (v) => (MENUS.some(([m]) => m === v) ? v : null);
  function navSubs(m) {
    const cur = (on) => `aria-current="${on}"`;
    if (m === "today") return [["t-todo", "오늘 할 일"], ["t-goal", "지금 단계 목표"], ["t-next", "다음 단계 미리보기"], ["t-news", "최근 바뀐 것"]]
      .map(([id, n]) => `<button class="ns" type="button" data-anchor="${id}">${n}</button>`);
    if (m === "intro") return CONTENT.intro.map((st) => `<button class="ns" type="button" data-nav="intro-${st.id}" ${cur(state.introStep === st.id)}>${CIRC[st.id]} ${st.title}</button>`);
    if (m === "kb") {
      const n = (k) => KB.filter((c) => c.group === k).length + (k === "class" ? C.length : 0);
      return [["all", "전체"], ...CONTENT.kbGroups].map(([k, name]) => `<button class="ns" type="button" data-nav="kb-${k}" ${cur(!state.kbClass && state.kbGroup === k || (k === "class" && !!state.kbClass))}>${name}${k === "all" ? "" : `<span class="n">${n(k)}</span>`}</button>`);
    }
    return LIBS.map(([k, name]) => `<button class="ns" type="button" data-nav="lib-${k}" ${cur(state.lib === k)}>${name}</button>`);
  }
  function renderNav() {
    const cur = menuOf(state.view);
    $("nav").innerHTML = MENUS.map(([m, n]) => `<div class="ng"><button class="nv" type="button" data-nav="${m}" aria-current="${m === cur ? "page" : "false"}">${n}</button>${m === cur ? `<div class="nsub">${navSubs(m).join("")}</div>` : ""}</div>`).join("");
    document.querySelectorAll("#tabbar [data-nav]").forEach((b) => b.setAttribute("aria-current", b.dataset.nav === cur ? "page" : "false"));
    $("me-v").textContent = `${state.cls} · ${S[state.stage]}`;
    $("cls-opts").innerHTML = C.map((c) =>
      `<button class="opt" type="button" data-cls="${c}" aria-pressed="${c === state.cls}">${c}</button>`).join("");
    $("stage-opts").innerHTML = S.map((s, i) =>
      `<button class="opt" type="button" data-stage-go="${i}" aria-pressed="${i === state.stage}">${s}</button>`).join("");
  }

  /* ---------- Routing ---------- */
  const RENDER = { pick: renderPick, today: renderToday, intro: renderIntro, kb: renderKb, lib: renderLib, search: renderSearch };
  function renderView() {
    VIEWS.forEach((v) => { $("v-" + v).hidden = v !== state.view; });
    renderNav();
    RENDER[state.view]();
    const b = state.back;
    $("backbar").hidden = !b;
    if (b) $("back-btn").textContent = b.search != null ? `← "${b.search}" 검색 결과로 돌아가기` : `← ${b.label}${ro(b.label)} 돌아가기`;
    measureBar();
  }
  function setHash(h) {
    try { history.replaceState(null, "", "#" + h); } catch (e) { /* sandboxed: hash stays */ }
  }
  function currentRoute() {
    switch (state.view) {
      case "today": return "today";
      case "intro": return "intro-" + state.introStep;
      case "kb": return state.kbClass ? "k-class-" + SLUG[state.kbClass] : state.kbGroup === "all" ? "kb" : "kb-" + state.kbGroup;
      case "lib": return "lib-" + state.lib;
      case "pick": return "pick";
      default: return "search";
    }
  }
  function routeLabel() {
    switch (state.view) {
      case "today": return "오늘";
      case "intro": return `입문 코스 ${CIRC[state.introStep]} ${CONTENT.intro[state.introStep - 1].title}`;
      case "kb": return state.kbClass ? `${state.kbClass} 직업 페이지` : state.kbGroup === "all" ? "백과" : `백과 ${GROUP_NAME[state.kbGroup]}`;
      case "lib": return LIB_NAME[state.lib];
      default: return "이전 화면";
    }
  }
  const here = () => (state.view === "search" ? { search: state.sq.trim(), y: scrollY } : { route: currentRoute(), y: scrollY, label: routeLabel() });
  function focusEl(id) {
    const el = document.getElementById(id);
    if (!el) { scrollTo({ top: 0, behavior: "auto" }); return; }
    if (el.tagName === "DETAILS") el.open = true;
    el.scrollIntoView({ behavior: "auto", block: "start" });
    flash(el);
  }
  // 주소 하나로 어디든 가요. opts.from이 있으면 「돌아가기」가 생겨요.
  let goSeq = 0;
  function go(route, opts) {
    opts = opts || {};
    let [h, focus] = String(route || "").replace(/^#/, "").split("#");
    if (LEGACY[h]) { const [r, f] = LEGACY[h].split("#"); h = r; focus = focus || f; }
    let m;
    let view = null, set = null, act = null;
    const keepBack = opts.from || null;
    if (h === "today") view = "today";
    else if (h === "pick") view = "pick";
    else if ((m = /^intro(?:-([1-5]))?$/.exec(h))) { view = "intro"; if (m[1]) set = () => { state.introStep = Number(m[1]); }; }
    else if (h === "kb") { view = "kb"; set = () => { state.kbGroup = "all"; state.kbClass = null; }; }
    else if ((m = /^kb-(\w+)$/.exec(h)) && (m[1] === "all" || GROUP_NAME[m[1]])) { view = "kb"; set = () => { state.kbGroup = m[1]; state.kbClass = null; }; }
    else if ((m = /^k-class(?:-(\w+))?$/.exec(h))) { view = "kb"; set = () => { state.kbClass = (m[1] && SLUG_CLS[m[1]]) || state.cls; }; }
    else if (h === "lib") view = "lib";
    else if ((m = /^lib-(\w+)$/.exec(h)) && LIB_NAME[m[1]]) { view = "lib"; set = () => { state.lib = m[1]; }; }
    else {
      const card = /^(?:k|wh)-(\w+)$/.exec(h);
      const faq = /^faq-(\d+)$/.exec(h);
      const word = /^w-(\d+)$/.exec(h);
      if (card && KB_BY[card[1]]) act = () => openCard(card[1]);
      else if (guideHash(h)) act = () => openGuide(guideHash(h));
      else if (byId[h]) act = () => jumpTo(h);
      else if (faq && CONTENT.faq[Number(faq[1])]) act = () => openFaq(Number(faq[1]));
      else if (word && CONTENT.words[Number(word[1])]) act = () => openWordAt(Number(word[1]));
      if (!act) return false;
    }
    // 그 화면에 쓸 자료를 아직 안 받았으면 받은 뒤에 다시 와요. 그사이 다른 곳으로 가면 이 이동은 버려요.
    const seq = ++goSeq;
    if (later(needOf(h), () => { if (seq === goSeq) go(route, opts); })) return true;
    closeTerm(); closeMe();
    state.back = keepBack;
    clearSearchBox();
    if (act) { act(); return true; }
    if (set) set();
    state.view = view;
    save();
    renderView();
    setHash(currentRoute());
    if (focus) focusEl(focus); else scrollTo({ top: 0, behavior: "auto" });
    return true;
  }
  function clearSearchBox() {
    state.sq = "";
    $("sq").value = "";
    $("bar").classList.remove("find-open");
    $("find-btn").setAttribute("aria-expanded", "false");
  }
  function openCard(key) {
    const c = KB_BY[key];
    state.view = "kb";
    state.kbClass = null;
    if (state.kbGroup !== "all" && state.kbGroup !== c.group) state.kbGroup = "all";
    state.kbOpen.add(key);
    renderView();
    setHash("k-" + key);
    const el = $("k-" + key);
    if (el) { el.scrollIntoView({ behavior: "auto", block: "start" }); flash(el); }
    return true;
  }
  function goBack() {
    const b = state.back;
    if (!b) return;
    state.back = null;
    if (b.search != null) {
      state.sq = b.search;
      $("sq").value = b.search;
      state.view = "search";
      renderView();
      scrollTo({ top: b.y, behavior: "auto" });
      return;
    }
    go(b.route);
    scrollTo({ top: b.y, behavior: "auto" });
  }
  // --top-h: 위 막대 높이. --bar-h: 그 아래 「돌아가기」까지 더한 높이(이동한 곳이 가리지 않게 scroll-margin에 써요).
  function measureBar() {
    const top = $("bar").offsetHeight;
    const back = $("backbar").hidden ? 0 : $("backbar").offsetHeight + 8;
    const root = document.documentElement.style;
    root.setProperty("--top-h", top + "px");
    root.setProperty("--bar-h", top + back + "px");
  }

  /* ---------- 내 캐릭터 panel ---------- */
  function openMe() {
    $("me-panel").hidden = false;
    $("me-btn").setAttribute("aria-expanded", "true");
    const cur = $("cls-opts").querySelector('[aria-pressed="true"]');
    if (cur) cur.focus({ preventScroll: true });
  }
  function closeMe(restore) {
    if ($("me-panel").hidden) return;
    $("me-panel").hidden = true;
    $("me-btn").setAttribute("aria-expanded", "false");
    if (restore) $("me-btn").focus({ preventScroll: true });
  }
  function rerenderKeep() {
    const y = scrollY;
    renderView();
    scrollTo({ top: y, behavior: "auto" });
  }

  /* ---------- Glossary popover ---------- */
  let termFrom = null;
  function showTerm(key, btn) {
    const name = CONTENT.wordNames[key] || key;
    const w = WORD_BY_TERM[name];
    if (!w) return;
    $("pop-t").textContent = w.term;
    $("pop-b").innerHTML = w.text;
    $("pop").dataset.term = w.term;
    $("pop").hidden = false;
    termFrom = btn || null;
    $("pop-x").focus({ preventScroll: true });
  }
  function closeTerm(restore) {
    if ($("pop").hidden) return;
    $("pop").hidden = true;
    if (restore && termFrom && document.contains(termFrom)) termFrom.focus({ preventScroll: true });
    termFrom = null;
  }
  function openWord(term) {
    const from = here();
    closeTerm();
    state.wordQ = term;
    $("word-q").value = term;
    go("lib-words", { from });
    const w = WORD_BY_TERM[term];
    const el = w && document.getElementById("w-" + w.i);
    if (el) { el.scrollIntoView({ behavior: "auto", block: "start" }); flash(el); }
  }

  /* ---------- Events ---------- */
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!t.closest(".me-wrap") && !t.closest("[data-me-open]")) closeMe();
    if (t.closest("#me-btn")) { if ($("me-panel").hidden) openMe(); else closeMe(); return; }
    if (t.closest("#me-done")) { closeMe(true); return; }
    if (t.closest("[data-me-open]")) { e.preventDefault(); openMe(); return; }
    if (t.closest("#back-btn")) { goBack(); return; }
    if (t.closest("#load-retry")) { const f = retryLoad; retryLoad = null; loadNote(""); if (f) f(); return; }
    if (t.closest("#load-reload")) { location.reload(); return; }
    if (t.closest("#find-btn")) {
      const open = !$("bar").classList.contains("find-open");
      $("bar").classList.toggle("find-open", open);
      $("find-btn").setAttribute("aria-expanded", String(open));
      measureBar();
      if (open) $("sq").focus(); else if (!state.sq.trim() && state.view === "search") endSearch();
      return;
    }
    const term = t.closest(".term[data-term]");
    if (term) { withParts(["words"], () => showTerm(term.dataset.term, term)); return; }
    if (!$("pop").hidden && !t.closest("#pop")) closeTerm();
    // 처음 화면
    const pc = t.closest("[data-pick-cls]");
    if (pc) { state.cls = pc.dataset.pickCls; pickTouched.cls = true; renderPick(); return; }
    const ps = t.closest("[data-pick-stage]");
    if (ps) { state.stage = Number(ps.dataset.pickStage); pickTouched.stage = true; renderPick(); return; }
    if (t.closest("[data-pick-go]") || t.closest("[data-pick-skip]")) {
      if (t.closest("[data-pick-skip]")) { state.cls = "전사"; state.stage = 0; }
      state.picked = true; save(); go("today"); return;
    }
    if (t.closest("[data-pick-new]")) {
      if (!pickTouched.stage) state.stage = 0;
      state.picked = true; state.introStep = 1; save(); go("intro-1"); return;
    }
    // 검색 결과
    const sr = t.closest("[data-sr]");
    if (sr) {
      const r = lastResults[Number(sr.dataset.sr)];
      if (r) go(r.go, { from: here() });
      return;
    }
    const srMore = t.closest("[data-sr-more]");
    if (srMore) { state.sMore.add(srMore.dataset.srMore); rerenderKeep(); return; }
    const srJump = t.closest("[data-sr-jump]");
    if (srJump) { const el = $("sr-" + srJump.dataset.srJump); if (el) el.scrollIntoView({ behavior: "auto", block: "start" }); return; }
    // 메뉴(돌아가기 없음)
    const nav = t.closest("[data-nav]");
    if (nav) {
      e.preventDefault();
      const r = nav.dataset.nav;
      if (r === "intro") go("intro-" + state.introStep);
      else go(r);
      return;
    }
    const anchor = t.closest("[data-anchor]");
    if (anchor) {
      if (state.view !== "today") go("today", {});
      focusEl(anchor.dataset.anchor);
      return;
    }
    // 본문 안 링크(돌아가기 생김)
    const jump = t.closest("a[data-jump]");
    if (jump) { e.preventDefault(); go(jump.getAttribute("href").slice(1), { from: here() }); return; }
    const guideGo = t.closest("[data-guide-go]");
    if (guideGo) {
      e.preventDefault();
      const inLib = state.view === "lib" && state.lib === "guides";
      go("g" + guideGo.dataset.guideGo, { from: inLib ? state.back : here() });
      return;
    }
    const whereGo = t.closest("[data-where-go]");
    if (whereGo) {
      e.preventDefault();
      const key = whereGo.dataset.whereGo;
      go(key ? "k-" + key : "kb", { from: here() });
      return;
    }
    const tabGo = t.closest("[data-tab-go]");
    if (tabGo) { e.preventDefault(); go(tabGo.dataset.tabGo, { from: here() }); return; }
    const pick = t.closest("[data-pick]");
    if (pick) { go(pick.dataset.pick, { from: here() }); return; }
    const st = t.closest("[data-stage-go]");
    if (st) {
      const n = Number(st.dataset.stageGo);
      if (n < 0 || n >= S.length) return;
      const target = st.dataset.scroll;
      const changed = n !== state.stage || !state.picked;
      state.stage = n;
      state.picked = true;
      save();
      if (changed) rerenderKeep();
      if (target) {
        const el = document.getElementById(target);
        if (el) el.scrollIntoView({ behavior: "auto", block: "start" });
      }
      return;
    }
    const c = t.closest("[data-cls]");
    if (c) {
      const changed = c.dataset.cls !== state.cls || !state.picked;
      state.cls = c.dataset.cls;
      state.picked = true;
      state.others.clear();
      save();
      if (changed) rerenderKeep();
      return;
    }
    const reset = t.closest("[data-check-reset]");
    if (reset) {
      const g = reset.dataset.checkReset;
      if (g === "day") checks.d = {}; else checks.w = {};
      writeJSON(CHECK_KEY, checks);
      const box = $("checklist");
      if (box) box.outerHTML = checklist();
      return;
    }
    const topic = t.closest("[data-faq-topic]");
    if (topic) {
      state.faqTopic = topic.dataset.faqTopic;
      state.faqQ = "";
      $("faq-q").value = "";
      renderFaq();
    }
  });

  document.addEventListener("change", (e) => {
    const box = e.target.closest("input[data-check]");
    if (!box) return;
    if (freshen()) {
      const el = $("checklist");
      if (el) el.outerHTML = checklist();
      return;
    }
    const g = box.dataset.g;
    if (box.checked) bucket(g)[box.dataset.check] = 1; else delete bucket(g)[box.dataset.check];
    writeJSON(CHECK_KEY, checks);
    box.closest(".chk").classList.toggle("on", box.checked);
    updateCheckCard(g);
  });
  // 백과 카드는 펼칠 때 내용을 그려요.
  $("b-kb").addEventListener("toggle", (e) => {
    const d = e.target;
    if (!d.matches || !d.matches("details.kc")) return;
    const key = d.dataset.k;
    if (d.open) {
      state.kbOpen.add(key);
      const body = d.querySelector(".kc-b");
      if (!body.innerHTML.trim()) body.innerHTML = kbBody(KB_BY[key]);
    } else state.kbOpen.delete(key);
  }, true);

  $("pop-x").addEventListener("click", () => closeTerm(true));
  $("pop-go").addEventListener("click", () => openWord($("pop").dataset.term));
  document.addEventListener("keydown", (e) => {
    if (!$("lb").hidden) {
      if (e.key === "Escape") closeZoom();
      else if (e.key === "Tab") { e.preventDefault(); (document.activeElement === $("lb-x") ? $("lb-in") : $("lb-x")).focus(); }
      return;
    }
    // 한글 등을 조합하는 중의 키는 단축키로 보지 않아요(그사이 포커스를 옮기면 조합 중이던 글자가 한 번 더 들어가요).
    if (e.isComposing || e.keyCode === 229) return;
    const typing = e.target.closest && e.target.closest("input, textarea, select, [contenteditable]");
    if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      if (MOBILE.matches) { $("bar").classList.add("find-open"); $("find-btn").setAttribute("aria-expanded", "true"); measureBar(); }
      $("sq").focus();
      $("sq").select();
      return;
    }
    if (e.key === "Escape" && !$("pop").hidden) closeTerm(true);
    else if (e.key === "Escape" && !$("me-panel").hidden) closeMe(true);
    else if (e.key === "Escape" && e.target.id === "sq") e.target.blur();
  });
  // 검색칸(전체 검색, 공략·영상·질문·용어 안에서 찾기)은 모두 이걸로 묶어요. get은 지금 찾은 말, run은 새 말로 찾기.
  // 한글처럼 IME로 글자를 조합하는 중에 엔터로 칸을 떠나거나(blur) 칸의 값을 다시 쓰면, 조합이 끝날 때
  // 조합 중이던 글자가 한 번 더 들어가요(「넘버락」+엔터 → 「넘버락락」). 그래서
  // - 조합 중 엔터(isComposing, keyCode 229)는 그냥 돌아가요. 조합이 끝난 뒤의 엔터만 onEnter로 가요.
  // - 조합 중 input은 찾기를 미뤄요(잠깐 멈추면 찾아요). compositionend에서 바로 한 번 찾아요.
  // - 찾을 때 칸의 값은 건드리지 않고, 이미 찾은 말과 같으면 다시 그리지 않아요.
  let composingIn = null;
  function searchBox(id, get, run, onEnter) {
    const el = $(id);
    let timer = 0;
    const fire = () => { clearTimeout(timer); if (el.value !== get()) run(el.value); };
    el.addEventListener("compositionstart", () => { composingIn = el; clearTimeout(timer); });
    el.addEventListener("compositionend", () => { composingIn = null; fire(); });
    el.addEventListener("blur", () => { if (composingIn === el) composingIn = null; });
    el.addEventListener("input", (e) => {
      clearTimeout(timer);
      if (e.isComposing || composingIn === el) timer = setTimeout(fire, 300);
      else fire();
    });
    el.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" || e.isComposing || e.keyCode === 229 || composingIn === el) return;
      if (onEnter) onEnter(e);
    });
  }
  searchBox("sq", () => state.sq, (v) => {
    state.sq = v;
    clearTimeout(sqTimer);
    sqTimer = setTimeout(() => {
      // 전체 검색은 모든 자료에서 찾아요. 사이트 판은 처음 찾을 때 자료를 모두 받아요.
      if (state.sq.trim()) withParts(NEED.search, () => { if (state.sq.trim()) showSearch(state.view === "search"); });
      else if (state.view === "search") endSearch();
    }, 120);
  }, (e) => e.target.blur());
  // 검색창에 들어가면 검색할 자료를 미리 받기 시작해요(실패는 실제로 찾을 때 알려요).
  $("sq").addEventListener("focus", () => { if (LAZY) NEED.search.forEach((p) => fetchPart(p).catch(() => {})); });
  $("lib-tabs").addEventListener("keydown", (e) => {
    const fwd = e.key === "ArrowRight", bk = e.key === "ArrowLeft";
    if (!fwd && !bk) return;
    e.preventDefault();
    const i = LIBS.findIndex(([k]) => k === state.lib);
    const next = LIBS[(i + (fwd ? 1 : LIBS.length - 1)) % LIBS.length][0];
    go("lib-" + next);
    withParts(needOf("lib-" + next), () => $("lt-" + next).focus());
  });

  searchBox("faq-q", () => state.faqQ, (v) => { state.faqQ = v; renderFaq(); });
  searchBox("g-q", () => state.gQ, (v) => { state.gQ = v; withParts(["gsearch"], renderGuides); });
  $("g-cats").addEventListener("click", (e) => {
    const b = e.target.closest("[data-g-cat]");
    if (!b) return;
    state.gCat = b.dataset.gCat;
    renderGuides();
  });
  $("g-levels").addEventListener("click", (e) => {
    const b = e.target.closest("[data-g-level]");
    if (!b) return;
    state.gLevel = b.dataset.gLevel;
    renderGuides();
  });
  $("g-mine").addEventListener("click", () => { state.gMine = !state.gMine; renderGuides(); });
  $("g-fresh").addEventListener("click", () => { state.gFresh = !state.gFresh; renderGuides(); });
  $("g-list").addEventListener("toggle", (e) => {
    const t = e.target;
    if (t.matches && t.matches("details.rw-cm")) {
      if (t.open) state.gCmShut.delete(t.dataset.gcm); else state.gCmShut.add(t.dataset.gcm);
      return;
    }
    const d = t.closest && t.closest("details.gd");
    if (!d || d !== t) return;
    if (d.open) state.gOpen.add(d.dataset.gid); else state.gOpen.delete(d.dataset.gid);
  }, true);
  $("g-list").addEventListener("click", (e) => {
    const view = e.target.closest("[data-gview]");
    if (view) {
      const card = view.closest("details.gd"), id = card.dataset.gid, sum = view.dataset.gview === "sum";
      if (sum) state.gSum.add(id); else state.gSum.delete(id);
      card.querySelectorAll(".gd-view [data-gview]").forEach((b) => b.setAttribute("aria-pressed", String(b === view)));
      card.querySelector('.gd-pane[data-pane="raw"]').hidden = sum;
      card.querySelector('.gd-pane[data-pane="sum"]').hidden = !sum;
      return;
    }
    const more = e.target.closest("[data-gmore]");
    if (more) {
      const id = more.dataset.gmore, list = more.parentElement.querySelector(".rw-list");
      state.gMore.add(id);
      list.insertAdjacentHTML("beforeend", GUIDE_BY_ID[id].raw.c.slice(RAW_SHOW).map((m) => rawComment(m, state.gQ.trim())).join(""));
      more.remove();
      fillImgs(list);
      if (list.children[RAW_SHOW]) list.children[RAW_SHOW].focus({ preventScroll: true });
      return;
    }
    const zoom = e.target.closest("[data-zoom]");
    if (zoom) openZoom(zoom);
  });
  $("lb-x").addEventListener("click", closeZoom);
  $("lb").addEventListener("click", (e) => { if (e.target === $("lb") || e.target === $("lb-in")) closeZoom(); });
  searchBox("word-q", () => state.wordQ, (v) => { state.wordQ = v; renderWords(); });
  $("chips").addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    state.cat = b.dataset.cat;
    renderVideos();
  });
  searchBox("q", () => state.q, (v) => { state.q = v; renderVideos(); });
  $("sort").addEventListener("click", () => {
    state.newest = !state.newest;
    renderVideos();
  });
  $("expand").addEventListener("click", () => {
    state.all = !state.all;
    if (!state.all) state.open.clear();
    renderVideos();
  });
  $("mine").addEventListener("click", () => {
    state.mine = !state.mine;
    if (state.mine && state.cat !== "전체" && !DATA.some((d) => inStage(d) && d.cat === state.cat)) state.cat = "전체";
    renderVideos();
  });
  $("list").addEventListener("click", (e) => {
    const more = e.target.closest("[data-others]");
    if (more) {
      const id = more.dataset.others;
      if (state.others.has(id)) state.others.delete(id); else state.others.add(id);
      state.open.add(id);
      document.getElementById(id).outerHTML = cardHtml(byId[id]);
      return;
    }
    const t = e.target.closest("[data-toggle]");
    if (!t) return;
    const id = t.dataset.toggle;
    const detail = document.getElementById("d-" + id);
    const willOpen = detail.hidden;
    detail.hidden = !willOpen;
    t.setAttribute("aria-expanded", String(willOpen));
    const n = t.textContent.split("·")[1].trim();
    t.textContent = (willOpen ? "접기" : "자세히 보기") + " · " + n;
    if (willOpen) state.open.add(id); else state.open.delete(id);
  });
  addEventListener("resize", measureBar);
  MOBILE.addEventListener("change", () => rerenderKeep());
  addEventListener("hashchange", () => {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h && h !== currentRoute() && !go(h)) setHash(currentRoute());
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && freshen() && state.view === "today") rerenderKeep();
  });

  /* ---------- Start ---------- */
  load();
  loadChecks();
  const start = decodeURIComponent(location.hash.slice(1));
  if (!(start && go(start))) go(state.picked ? "today" : "pick");
