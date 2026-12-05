  /* 자료(DATA·GUIDE·CONTENT·LAZY)는 index.html 안에 있어요. */
  const CATS = ["전체", "가이드", "시스템", "제작·생활", "직업·마법", "사냥터·지역", "파티·토벌", "PvP", "이벤트", "꾸밈", "소식"];
  const S = GUIDE.stageNames;
  const C = GUIDE.classNames;
  // 메뉴는 찾는 순서대로예요: 찾기(첫 화면) → 어디서 사냥하나 → 무엇을 어디서 받나 → 내 캐릭터(오늘 할 일·승급 계산기) → 읽을거리.
  const MENUS = [["home", "찾기"], ["hunt", "사냥터"], ["quest", "퀘스트"], ["me", "내 캐릭터"], ["guide", "가이드"]];
  // 화면(v-<이름>). 검색 결과(search)는 찾기 화면(v-home) 안에 그려요. 승급 계산기(calc)는 「내 캐릭터」 메뉴 아래,
  // intro·kb(직업·주제)·diff(봉황은 이게 달라요)·lib(디스코드 공략·영상·질문·용어·패치)는 「가이드」 메뉴 아래예요.
  const VIEWS = ["home", "me", "hunt", "quest", "calc", "guide", "intro", "kb", "diff", "lib"];
  const MENU_OF = { home: "home", search: "home", me: "me", calc: "me", hunt: "hunt", quest: "quest", guide: "guide", intro: "guide", kb: "guide", diff: "guide", lib: "guide" };
  const METABS = [["me", "내 캐릭터"], ["calc", "승급 계산기"]];
  const PXM = `<svg class="pxm" aria-hidden="true"><use href="#px-bh"/></svg>`;
  const LIBS = [["guides", "디스코드 공략"], ["videos", "영상 도감"], ["faq", "질문 모음"], ["words", "용어 사전"], ["news", "패치 기록"]];
  // 가이드 하위 탭: [주소, 이름]
  const GTABS = [["guide", "가이드 홈"], ["intro", "입문 코스"], ["topics", "직업·주제"], ["diff", "봉황은 이게 달라요"], ...LIBS.map(([k, n]) => ["lib-" + k, n])];
  // 사냥터 도감 구간 칩: 승급 전은 레벨 구간, 그 뒤는 승급 단계
  const BANDS = [["all", "전체"], ["b1", "Lv 1~29"], ["b2", "Lv 30~69"], ["b3", "Lv 70~98"], ["s0", "Lv 99"], ["s1", "1차"], ["s2", "2차"], ["s3", "3차"], ["s4", "4차"], ["s5", "5차"]];
  const BAND_NAME = Object.fromEntries(BANDS);
  const BAND_LV = { b1: [1, 29], b2: [30, 69], b3: [70, 98] };
  const LIB_NAME = Object.fromEntries(LIBS);
  const CIRC = ["", "①", "②", "③", "④", "⑤"];
  const MOBILE = matchMedia("(max-width: 720px)");
  const CLASS_VIDEOS = ["1eXWNbVvjZ0", "sIKdeChAtow", "wYOEp9sTzI8", "J_bcvfiHu2I", "vQQO3bMAWB0", "cj8RONghN7U"];
  const PREF = "bonghwang-guide:v4";
  const OLD_PREFS = ["bonghwang-guide:v3", "bonghwang-videos:v2"];
  const CHECK_KEY = "bonghwang-guide:checks:v1";
  const INTRO_LEAD = "메이플스토리 월드에서 옛 바람의나라를 다시 연 서버 「신바람: 봉황」의 공략이에요(넥슨 바람의나라 클래식과는 다른 곳이에요). 공식 디스코드 공지·공략 글·질문게시판·채팅과 공식 유튜브 영상을 모아, 가장 최근 공지를 먼저 따라 정리했어요.";
  // 옛 주소(탭·섹션 id) → 새 자리. "주소#요소"면 그 요소로 가요.
  // 2026-12-01 메뉴(오늘 · 입문 코스 · 백과 · 자료실)와 그 전 탭 구조의 주소를 모두 받아요.
  // 2026-12-05부터 첫 화면은 찾기(#home)예요. 옛 「내 캐릭터 고르기」(#pick)는 내 캐릭터로, 옛 검색 결과(#search)는 찾기로 가요.
  const LEGACY = {
    pick: "me", search: "home", find: "home",
    today: "me", start: "intro-1", grow: "me", daily: "me", stageview: "me#t-goal", checklist: "me#t-todo",
    class: "k-class", disc: "k-class#disc", gear: "topics#kbs-gear", quests: "quest-grade", route99: "intro-4#route99", where: "quest",
    kb: "quest", "kb-all": "quest", "kb-daily": "quest-daily", "kb-grade": "quest-grade", "kb-raid": "quest-raid", "kb-craft": "quest-craft",
    "kb-life": "quest-life", "kb-move": "quest-move", "kb-pvp": "quest-pvp", "kb-event": "quest-event", "kb-quest": "quest-etc",
    "kb-gear": "topics#kbs-gear", "kb-money": "topics#kbs-money", "kb-class": "topics#kbs-class",
    lib: "guide", faq: "lib-faq", words: "lib-words", guides: "lib-guides", "g-all": "lib-guides#g-all", videos: "lib-videos", news: "lib-news",
    "t-classes": "intro-2", "t-keys": "intro-3", "t-cmds": "intro-3",
  };

  const SLUG = CONTENT.classSlug;
  const SLUG_CLS = Object.fromEntries(Object.entries(SLUG).map(([c, s]) => [s, c]));
  const KB = CONTENT.kb;
  const KB_BY = Object.fromEntries(KB.map((c) => [c.key, c]));
  const GROUP_NAME = Object.fromEntries(CONTENT.kbGroups);
  // 퀘스트 도감 종류: [주소 키, where.json kind, 화면 이름]
  const QKINDS = CONTENT.questKinds;
  const QKIND_SLUG = Object.fromEntries(QKINDS.map(([s, k]) => [k, s]));
  const QKIND_NAME = Object.fromEntries(QKINDS.map(([s, , n]) => [s, n]));
  const GROUNDS = CONTENT.grounds;
  const GROUND_BY = Object.fromEntries(GROUNDS.map((g) => [g.key, g]));
  // 받는 곳. 사이트 판은 처음에 체크리스트에 걸린 카드만 있고, 퀘스트 도감 자료(kb 묶음)를 받으면 모두 채워요.
  const WHERE_BY = {};
  const fillWhere = () => KB.forEach((c) => { if (c.w) WHERE_BY[c.key] = { ...c.w, key: c.key, name: c.title }; });
  fillWhere();
  const CHECK_OF = {};
  CONTENT.checks.forEach((c) => {
    const k = CONTENT.checkWhere[c.id] || c.id;
    (CHECK_OF[k] = CHECK_OF[k] || []).push(c);
  });

  const state = {
    view: "home", cls: "전사", stage: 0, picked: false, introStep: 1,
    // 내 캐릭터 값(안 넣었으면 null). 승급한 캐릭터의 레벨은 99로 봐요(myLv).
    lv: null, hp: null, mp: null, theme: "dark", meEdit: false,
    huntBand: "all", huntCls: "all", huntParty: "all", huntMine: false, huntQ: "", huntOpen: new Set(),
    questKind: "all", questMine: false, questQ: "",
    calcCls: null, calcStage: 0, calcHp: null, calcMp: null, calcRate: null,
    kbClass: null, kbOpen: new Set(), lib: "guides",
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

  // 자료 나무에서 화면에 보이는 글자만 모아요(검색용). 키·단계·직업 같은 표시용이 아닌 칸은 건너뛰어요.
  const SKIPK = new Set(["t", "key", "id", "tone", "min", "st", "cls", "arg", "list", "wide", "open", "g", "sec", "until", "group", "kind", "sure", "i", "search", "thumb", "url", "images", "imageOnly", "date", "range", "cat", "level", "stage", "pick", "who", "faq", "guides", "videos", "rel", "picks", "quests", "req", "party"]);
  function deepText(o, out) {
    out = out || [];
    if (o == null) return out;
    if (typeof o === "string") out.push(o);
    else if (Array.isArray(o)) o.forEach((x) => deepText(x, out));
    else if (typeof o === "object") for (const [k, v] of Object.entries(o)) if (!SKIPK.has(k)) deepText(v, out);
    return out;
  }
  const norm = (s) => s.toLowerCase().replace(/\s+/g, "");

  /* ---------- 나눠 불러오기 ----------
     사이트 판은 영상·퀘스트 도감·사냥터 도감·질문·용어·입문·디스코드 공략·패치 자료를 묶음별 json으로 나눠 두고, 그 화면을 열 때 받아요.
     받기 전에는 겉만 있는 자리표시(키·제목·id 등)가 있고, 받은 묶음을 같은 자리에 합쳐요. 아티팩트 판은 처음부터 모두 있어요. */
  const PARTS = ["kb", "faq", "words", "intro", "gmeta", "guides", "gsearch", "videos", "news", "hunt"];
  // 묶음을 합친 뒤 할 일(아티팩트 판은 시작할 때 모두 해요)
  const PART_INIT = {
    kb() {
      fillWhere();
      // 퀘스트 도감 안에서 찾기용 글자(이름·NPC·위치·조건·보상·하는 법)
      KB.forEach((c) => { if (c.w) c.search = norm(bare(deepText([c.title, c.w, c.once, c.blocks]).join(" "))); });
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
    hunt() {
      GROUNDS.forEach((g) => { g.search = norm(bare(deepText([g.name, g.region, g.sum, g.enter, g.route, g.mobs, g.drops, g.exp, g.tips, g.conflict, g.recs]).join(" "))); });
    },
    faq() { CONTENT.faq.forEach((f, i) => { f.i = i; f.search = (plain(f.q) + " " + plain(f.a) + " " + f.topic).toLowerCase(); }); },
    words() {
      CONTENT.words.forEach((w, i) => { w.i = i; w.search = (w.term + " " + w.aka.join(" ") + " " + plain(w.text)).toLowerCase(); });
      CONTENT.words.forEach((w) => { WORD_BY_TERM[w.term] = w; });
    },
  };
  // 화면마다 먼저 받아 둘 묶음
  const NEED = {
    intro: ["intro"], kb: ["kb", "faq", "gmeta"], hunt: ["hunt"],
    // 질문의 답 카드는 받는 곳(kb)과 공략 글 주소(gmeta)도 써요.
    guides: ["gmeta", "guides"], videos: ["videos"], faq: ["faq", "kb", "gmeta"], words: ["words"], news: ["news"],
    search: ["kb", "intro", "faq", "words", "gmeta", "guides", "videos", "news", "hunt"],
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
      if (VIEWS.every((v) => $("v-" + v).hidden)) go("home");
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
    if (/^(hunt|h-)/.test(h)) return NEED.hunt;
    if (/^(quest|topics|kb|k-|wh-)/.test(h)) return NEED.kb;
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
    // 레벨·체력·마력·화면 밝기는 2026-12-02에 더한 칸이에요. 옛 저장값에는 없으니 없는 대로 둬요(같은 키 v4를 이어 써요).
    const num = (v, max) => (Number.isFinite(v) && v >= 0 && v <= max ? Math.round(v) : null);
    state.lv = num(saved.lv, 99) || null;
    state.hp = num(saved.hp, 1e9);
    state.mp = num(saved.mp, 1e9);
    state.theme = saved.theme === "light" ? "light" : "dark";
  }
  function save() {
    writeJSON(PREF, { cls: state.cls, stage: state.stage, picked: state.picked, intro: state.introStep, lv: state.lv, hp: state.hp, mp: state.mp, theme: state.theme });
  }
  function applyTheme() {
    const light = state.theme === "light";
    if (light) document.documentElement.setAttribute("data-theme", "light"); else document.documentElement.removeAttribute("data-theme");
    const b = $("theme-btn");
    b.setAttribute("aria-pressed", String(light));
    b.setAttribute("aria-label", light ? "어두운 화면으로 바꾸기" : "밝은 화면으로 바꾸기");
    b.title = light ? "어두운 화면으로" : "밝은 화면으로";
  }

  /* ---------- 내 캐릭터 값: 숫자 읽기·쓰기 ---------- */
  // "150000", "150,000", "15만", "1.2억"을 읽어요. 빈칸은 null, 못 읽는 글자는 undefined(그대로 둬요).
  function parseNum(v) {
    const t = String(v).replace(/[,\s]/g, "");
    if (!t) return null;
    const m = /^(\d+(?:\.\d+)?)(만|억)?$/.exec(t);
    if (!m) return undefined;
    const n = Number(m[1]) * (m[2] === "만" ? 1e4 : m[2] === "억" ? 1e8 : 1);
    return Number.isFinite(n) ? Math.round(n) : undefined;
  }
  const fmtN = (n) => Math.round(n).toLocaleString("ko-KR");
  // 150000 → 15만, 65000 → 6.5만, 2400000 → 240만, 120000000 → 1.2억, 2500000000000 → 2.5조
  function man(n) {
    const t = (x) => String(Math.round(x * 100) / 100);
    if (n >= 1e12) return t(n / 1e12) + "조";
    if (n >= 1e8) return t(n / 1e8) + "억";
    if (n >= 1e4) return t(n / 1e4) + "만";
    return fmtN(n);
  }
  // 승급한 캐릭터는 레벨 99. 승급 전인데 레벨을 안 넣었으면 null.
  const myLv = () => (state.stage > 0 ? 99 : state.lv);
  const nodata = (t) => `<span class="nodata">${t || "자료에 없음"}</span>`;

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
  const clsHit = (m) => state.picked && Array.isArray(m.cls) && m.cls.includes(state.cls);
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
        <span class="sv-dot" aria-hidden="true">${i === s ? PXM : ""}</span><span class="sv-s">${name}</span><span class="sv-t">${t || "—"}${q}</span></button></li>`;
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
    return `<h4 class="kc-k">${t.sum}</h4>${tableHtml({ ...t.table, rows })}<p class="tnote">지금 단계(${S[state.stage]}) 줄은 아래 「지금 단계 자세히 › 갈 사냥터」 칸에 있어요. 사냥터마다 한 줄씩 보려면 <a href="#hunt" data-tab-go="hunt">사냥터 도감</a>.</p>`;
  }
  function rewardTb(b) {
    const R = CONTENT.today.reward;
    const cols = b.arg === "tb" ? [0, 1, 2] : [0, 3, 4];
    return `<h4 class="kc-k">하루 1회 보상</h4><p class="sub">${R.sub}</p>${tableHtml({ head: cols.map((i) => R.head[i]), rows: R.rows.map((r) => ({ ...r, c: cols.map((i) => r.c[i]) })), note: R.note, min: 420 })}`;
  }
  function classPick() {
    return `<div class="classpick" role="group" aria-label="직업 고르기">${C.map((c) =>
      `<button class="opt" type="button" data-cls="${c}" aria-pressed="${state.picked && c === state.cls}">${c}</button>`).join("")}</div>
      <p class="tnote">고르면 「내 캐릭터」 화면과 도감이 그 직업에 맞춰 바뀌어요. 위쪽 「내 직업으로 거르기」에서 언제든 바꿀 수 있어요.</p>`;
  }
  function introDone() {
    return `<div class="introdone"><p>입문 코스는 여기까지예요. 매일은 「내 캐릭터」에서 오늘 할 일과 갈 사냥터를 챙기고, 궁금한 건 「찾기」나 도감에서 찾아요.</p>
      <div class="filter-row"><button class="btn" type="button" data-nav="hunt">사냥터 도감</button><button class="btn" type="button" data-nav="quest">퀘스트 도감</button><button class="btn" type="button" data-nav="lib-faq">질문 모음</button></div></div>`;
  }

  function checkCard(g, title, items) {
    const secs = [];
    items.filter((c) => c.g === g).forEach((c) => {
      let sec = secs.find((x) => x.name === c.sec);
      if (!sec) { sec = { name: c.sec, items: [] }; secs.push(sec); }
      sec.items.push(c);
    });
    // 레벨이 모자라 아직 못 하는 줄은 그 묶음 맨 아래로 보내요(승급 전 캐릭터가 레벨을 넣었을 때만).
    secs.forEach((x) => { x.items = [...x.items.filter((c) => !needLv(c)), ...x.items.filter(needLv)]; });
    const all = secs.flatMap((x) => x.items);
    const seen = new Set();
    const done = all.filter((c) => bucket(g)[c.id]).length;
    const pct = all.length ? Math.round((done / all.length) * 100) : 0;
    const body = all.length
      ? secs.map((x) => `<p class="ck-sec">${esc(x.name)}</p><ul class="ck-list">${x.items.map((c) => {
          const on = !!bucket(g)[c.id];
          return `<li><label class="chk${on ? " on" : ""}"><input type="checkbox" data-check="${c.id}" data-g="${g}"${on ? " checked" : ""}><span>${c.text}${needLv(c) ? ` <span class="tag none">레벨 ${needLv(c)}부터</span>` : ""}</span></label>${whereLine(c, seen)}</li>`;
        }).join("")}</ul>`).join("")
      : `<p class="ck-empty">이 단계에 해당하는 항목이 없어요.</p>`;
    return `<div class="ck-card" data-ck="${g}">
      <div class="ck-head"><h4>${title}</h4><span class="ck-count"><b>${done}</b> / ${all.length}</span>
        <button class="btn small" type="button" data-check-reset="${g}">${g === "day" ? "오늘" : "이번 주"} 체크 지우기</button></div>
      <div class="ck-bar"><span style="width:${pct}%"></span></div>
      ${body}
    </div>`;
  }
  // 이 체크리스트 줄을 하려면 필요한 레벨(내 레벨이 모자랄 때만 숫자, 아니면 0)
  function needLv(c) {
    const k = KB_BY[CONTENT.checkWhere[c.id] || c.id], lv = myLv();
    return k && k.req && k.req.lv && lv != null && lv < k.req.lv ? k.req.lv : 0;
  }
  function checklist() {
    freshen();
    const today = checks.day;
    const items = CONTENT.checks.filter((c) => c.st[0] <= state.stage && state.stage <= c.st[1] && (!c.until || today <= c.until));
    return `<div id="checklist">
      <div class="ck-meta"><span class="step">${S[state.stage]}</span><span>기준 · 직업과 상관없이 같아요 · 오늘 ${short(today)}(한국 시간)</span>
        ${storageOK ? "" : `<span class="warnline">이 브라우저는 저장이 막혀 있어 새로 고치면 체크가 지워져요.</span>`}</div>
      <div class="ck-grid">${checkCard("day", "오늘", items)}${checkCard("week", "이번 주", items)}</div>
      <p class="tnote">승급을 바꾸면 그 단계 항목으로 바뀌어요. 낮은 단계 일퀘 중에도 계속 받을 수 있는 게 있어요(예: 선비족 소탕은 1차 이상). ${chip("notice", "공지")} 줄마다 「받는 곳」은 누구(NPC) · 어디예요. 모든 퀘스트·제작·이동의 받는 곳은 <a href="#quest" data-tab-go="quest">퀘스트 도감</a>에 모았어요.</p>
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

  /* Where: 받는 곳 (퀘스트 도감 줄의 뼈대) */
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
        <button class="linkbtn" type="button" data-where-go="${key}">퀘스트 도감에서 모두 보기 →</button>
      </div></details>
    </div>`;
  }
  const CUSTOM = { checklist, routeTable, groundTips, rewardTb, classPick, introDone };

  /* ---------- 내 캐릭터 값 입력 칸 ---------- */
  // 레벨·체력·마력 입력 칸. 값은 state에서 읽어 채우고, 치는 동안에는 칸을 다시 그리지 않아요(statInput).
  function statFields(pre) {
    const v = (n) => (n == null ? "" : String(n));
    const up = state.stage > 0;
    return `<div class="fields">
      <label class="field">레벨<input id="${pre}-lv" data-stat="lv" type="text" inputmode="numeric" autocomplete="off" placeholder="${up ? "99" : "1~99"}" value="${up ? "" : v(state.lv)}"${up ? " disabled" : ""}></label>
      <label class="field">체력<input id="${pre}-hp" data-stat="hp" type="text" inputmode="numeric" autocomplete="off" placeholder="장비 뺀 값" value="${v(state.hp)}"></label>
      <label class="field">마력<input id="${pre}-mp" data-stat="mp" type="text" inputmode="numeric" autocomplete="off" placeholder="장비 뺀 값" value="${v(state.mp)}"></label>
    </div>`;
  }

  /* ---------- 내 캐릭터 ---------- */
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
      <p class="tnote">모든 단계 보상과 하는 법은 퀘스트 도감의 <a href="#k-tb" data-where-go="tb">토벌</a> · <a href="#k-dg" data-where-go="dg">대돌격</a> 줄에 있어요.</p>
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

  /* 사냥터 추천: content_dex.py의 recs(레벨 구간 또는 승급 단계, 직업, w=1 많이 꼽힌 곳·2 대안·3 이름만 나온 곳) 가운데 내 캐릭터에 맞는 것 */
  function recFor(g) {
    const lv = myLv();
    let best = null;
    for (const r of g.recs || []) {
      if (r.cls && !r.cls.includes(state.cls)) continue;
      if (r.st) { if (state.stage === 0 || state.stage < r.st[0] || state.stage > r.st[1]) continue; }
      else if (state.stage !== 0 || lv == null || lv < r.lv[0] || lv > r.lv[1]) continue;
      if (!best || r.w < best.w || (r.w === best.w && r.cls && !best.cls)) best = r;
    }
    return best;
  }
  function recGrounds() {
    return GROUNDS.map((g, i) => ({ g, r: recFor(g), i })).filter((x) => x.r)
      .sort((a, b) => a.r.w - b.r.w || (b.r.cls ? 1 : 0) - (a.r.cls ? 1 : 0) || a.i - b.i).slice(0, 4);
  }
  // 내 구간 칩: 승급했으면 그 단계, 승급 전이면 레벨 구간(레벨을 안 넣었으면 null)
  function myBand() {
    if (state.stage > 0) return "s" + state.stage;
    const lv = state.lv;
    return lv == null ? null : lv >= 99 ? "s0" : lv >= 70 ? "b3" : lv >= 30 ? "b2" : "b1";
  }
  function partyTag(g) { return g.party ? `<span class="tag">${g.party === "둘 다" ? "혼자·파티" : g.party}</span>` : ""; }
  function pkTag(g) { return g.pk === true ? `<span class="tag pk">PK</span>` : ""; }
  function huntCard() {
    const recs = recGrounds();
    const band = myBand();
    const more = `<button class="linkbtn more" type="button" data-nav="${band ? "hunt-" + band : "hunt"}">사냥터 도감 →</button>`;
    if (state.stage === 0 && state.lv == null) {
      return `<div class="dcard" id="dc-hunt"><h3>지금 갈 사냥터${more}</h3>
        <p class="note">레벨을 넣으면 그 레벨에 맞는 곳을 골라 드려요. 99까지는 봉황의두루마리가 보내 주는 곳을 따라가는 게 기본이에요. ${chip("notice", "공지")}</p>
        <div class="filter-row">${["b1", "b2", "b3", "s0"].map((b) => `<button class="btn small" type="button" data-nav="hunt-${b}">${BAND_NAME[b]} 사냥터</button>`).join("")}</div></div>`;
    }
    const who = state.stage > 0 ? `${state.cls} · ${S[state.stage]}` : `${state.cls} · Lv ${state.lv}`;
    return `<div class="dcard" id="dc-hunt"><h3>지금 갈 사냥터 <small>${who} 기준</small>${more}</h3>
      ${recs.length ? `<div class="rec">${recs.map(({ g, r }) => `<button class="rec-i" type="button" data-hunt-go="${g.key}">
        <b>${g.name}</b><span class="why">${r.why}${r.w >= 2 ? " · 대안" : ""}</span><span class="dx-tags">${r.cls ? `<span class="tag fit">${state.cls}</span>` : ""}${partyTag(g)}${pkTag(g)}</span></button>`).join("")}</div>`
        : `<p class="note">이 구간에 꼽힌 사냥터가 자료에 없어요. 사냥터 도감에서 구간을 넓혀 보세요.</p>`}
      <p class="tnote">디스코드·영상에서 많이 꼽힌 곳 순서예요. 누르면 사냥터 도감에서 가는 길과 팁이 펼쳐져요.</p></div>`;
  }
  // 승급 조건(content_dex.PROMO): 직업 cls가 to 단계로 올라갈 때
  const promoOf = (cls, to) => CONTENT.promo.find((p) => p.cls === cls && p.to === to);
  const KIND_NOTE = { "조건": "공지 조건", "칼승": "칼승(최소) 기준", "풀체": "풀승(끝까지) 기준", "권장": "권장" };
  function reqBar(q, cur) {
    const head = `<b>${q.stat} ${man(q.v)}</b> <span class="tag${q.kind === "조건" ? " fit" : ""}">${KIND_NOTE[q.kind]}</span>${q.src}`;
    if (cur == null) return `<div class="pg"><div class="pg-h"><span>${head}</span><span class="num">지금 ${q.stat}을 안 넣었어요</span></div><div class="pg-t"><span style="width:0%"></span></div>${q.note ? `<div class="pg-n">${q.note}</div>` : ""}</div>`;
    const pct = Math.max(0, Math.min(100, Math.floor((cur / q.v) * 100))), left = q.v - cur;
    return `<div class="pg${left <= 0 ? " done" : ""}" data-pct="${pct}"><div class="pg-h"><span>${head}</span><span class="num">${fmtN(cur)} / ${fmtN(q.v)} (${pct}%)</span></div>
      <div class="pg-t"><span style="width:${pct}%"></span></div>
      <div class="pg-n">${left > 0 ? `<b>${fmtN(left)}</b> 남았어요(${man(left)})` : `<b>채웠어요</b>`}${q.note ? ` · ${q.note}` : ""}</div></div>`;
  }
  function promoCard() {
    const s = state.stage, cls = state.cls;
    const more = `<button class="linkbtn more" type="button" data-nav="calc">승급 계산기 →</button>`;
    if (s >= S.length - 1) return `<div class="dcard" id="dc-promo"><h3>다음 승급까지${more}</h3><p class="note">5차(존좌)가 지금 마지막 승급이에요. 6차 승급이 예고됐어요(시기 미정). ${chip("notice", "공지 11-29")}</p></div>`;
    const to = s + 1, p = promoOf(cls, to), t = titleOf(cls, to);
    const lv = myLv();
    const lvBar = s === 0 && lv != null && lv < 99
      ? `<div class="pg" data-pct="${Math.floor((lv / 99) * 100)}"><div class="pg-h"><span><b>레벨 99</b> <span class="tag fit">공지 조건</span></span><span class="num">Lv ${lv} / 99</span></div><div class="pg-t"><span style="width:${Math.floor((lv / 99) * 100)}%"></span></div><div class="pg-n"><b>${99 - lv}</b> 레벨 남았어요. 승급은 레벨 99부터예요.</div></div>` : "";
    const bars = p.reqs.map((q) => reqBar(q, q.stat === "체력" ? state.hp : state.mp)).join("");
    return `<div class="dcard" id="dc-promo"><h3>다음 승급까지 <small>${S[to]}${t ? ` · ${esc(t)}` : ""}</small>${p.check ? chip("check", "확인 필요") : ""}${more}</h3>
      ${lvBar}${bars || `<p class="note">${nodata("체력·마력 기준이 자료에 없음")}</p>`}
      ${p.note ? `<p class="tnote">${p.note}</p>` : ""}
      <p class="tnote"><b>내는 것</b> ${CONTENT.promoItems[to]}</p></div>`;
  }
  function todoCard() {
    const T = CONTENT.today;
    return `<div class="dcard wide" id="dc-todo"><h3 id="t-todo">${T.head.text} <small>${S[state.stage]} 기준 · 할 수 있는 것 먼저</small><button class="linkbtn more" type="button" data-nav="quest-daily">퀘스트 도감 →</button></h3>
      ${T.head.sub ? `<p class="sub">${T.head.sub}</p>` : ""}
      ${checklist()}</div>`;
  }
  // 최근 패치 가운데 내 직업(직업 이름·칭호·마법 이름)이나 내 단계(「N차」, 승급 전은 레벨 조건)를 말한 줄
  function myNews() {
    const k = GUIDE.classes[state.cls];
    const words = new Set([state.cls, ...k.titles.filter(Boolean)]);
    [...k.stages.flatMap((st) => st.spells.map(([n]) => n)), ...k.loose.map(([n]) => n)].forEach((n) => n.split(/[·\s,]+/).forEach((w) => { if (w.length >= 3) words.add(w.replace(/['’].*$/, "")); }));
    const ws = [...words].filter((w) => w.length >= 2);
    const s = state.stage, out = [];
    for (const [d, items] of CONTENT.news) {
      for (const t of items) {
        const text = bare(t);
        let why = ws.some((w) => text.includes(w)) ? "직업" : "";
        if (!why) {
          if (s === 0) { if (/승급 전|레벨 ?\d+|99/.test(text)) why = "단계"; }
          else for (const m of text.matchAll(/(\d)(?:[~·](\d))?차/g)) { const a = Number(m[1]), b = m[2] ? Number(m[2]) : a; if (a <= s && s <= b) { why = "단계"; break; } }
        }
        if (why) out.push({ d, t, why });
      }
    }
    return out;
  }
  function newsCard() {
    const all = myNews(), rows = all.slice(0, 5);
    const more = `<button class="linkbtn more" type="button" data-nav="lib-news">패치 기록 →</button>`;
    return `<div class="dcard" id="dc-news"><h3>내 직업 소식 <small>${state.cls} · ${S[state.stage]}</small>${more}</h3>
      ${rows.length ? `<ul class="mini">${rows.map((r) => `<li><span class="d">${r.d.replace("-", ".")}</span><span class="tag${r.why === "직업" ? " fit" : ""}">${r.why === "직업" ? state.cls : S[state.stage]}</span> ${r.t}</li>`).join("")}</ul>${all.length > rows.length ? `<p class="tnote">최근 패치에서 ${all.length}줄을 찾았어요. 나머지는 패치 기록에 있어요.</p>` : ""}`
        : `<p class="note">최근 패치에 ${state.cls}이나 ${S[state.stage]} 단계를 따로 말한 줄이 없어요.</p>`}
      <button class="linkbtn" type="button" data-tab-go="k-class">${state.cls} 직업 페이지 →</button></div>`;
  }
  function meStats() {
    const lv = myLv();
    const one = (k, v, f) => (v == null ? `<span class="stat none">${k} 안 넣음</span>` : `<span class="stat">${k}<b>${f ? f(v) : v}</b></span>`);
    return one("레벨", lv) + one("체력", state.hp, fmtN) + one("마력", state.mp, fmtN);
  }
  function meCards() { return huntCard() + promoCard() + todoCard() + newsCard(); }
  // 값을 치는 동안에는 입력 칸을 그대로 두고 카드와 요약 줄만 다시 그려요.
  function renderMeCards() {
    if (state.view !== "me" || !$("me-cards")) return;
    $("me-cards").innerHTML = meCards();
    $("me-stats").innerHTML = meStats();
  }
  function renderMe() {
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
    const empty = state.hp == null && state.mp == null && (s > 0 || state.lv == null);
    $("b-me").innerHTML = `
      <div class="me-top">
        <div class="me-id"><h2 class="th-name">${PXM}${cls} · ${S[s]}${title ? ` <em>${title}${unsure}</em>` : ""}</h2>
          <div class="me-stats" id="me-stats">${meStats()}</div></div>
        <ol class="sv-track" aria-label="${cls} 승급 단계 (누르면 그 단계로 바뀌어요)">${trackHtml(cls, s)}</ol>
        <p class="hero-sub">${esc(g.label)} · ${esc(g.exp)} · ${esc(k.role)}</p>
        <details class="me-edit" id="me-edit"${state.meEdit || empty || !state.picked ? " open" : ""}><summary>내 캐릭터 값 넣기·고치기</summary>
          <div class="me-form">${state.picked ? "" : `<p class="note" id="me-unpicked">직업을 아직 고르지 않았어요. 지금은 ${cls} · ${S[s]} 기준으로 보여 드려요. 아래에서 고르면 그에 맞춰 바뀌어요.</p>`}
            <div class="me-group"><span class="me-k" id="mf-cls">직업</span><div class="me-opts" role="group" aria-labelledby="mf-cls">${C.map((c) => `<button class="opt" type="button" data-cls="${c}" aria-pressed="${c === cls}">${c}</button>`).join("")}</div></div>
            <div class="me-group"><span class="me-k" id="mf-st">승급</span><div class="me-opts" role="group" aria-labelledby="mf-st">${S.map((n, i) => `<button class="opt" type="button" data-stage-go="${i}" aria-pressed="${i === s}">${n}</button>`).join("")}</div></div>
            ${statFields("mf")}
            <p class="save-note">이 브라우저에만 저장돼요(서버로 보내지 않아요). 체력·마력은 장비를 뺀 값이에요. 채팅 <code>/승급</code>이나 영혼사에서 알려 주는 값을 넣어요. 「15만」처럼 써도 되고, 비워 둬도 돼요.${storageOK ? "" : ` <span class="warnline">이 브라우저는 저장이 막혀 있어 새로 고치면 지워져요.</span>`}</p>
          </div></details>
      </div>
      <div class="dash" id="me-cards">${meCards()}</div>
      ${block(T.notice)}
      <div class="folds">${rewardFold()}${T.folds.filter((f) => f.id !== "route").map(foldBox).join("")}</div>
      <h3 class="sec me-more" id="t-goal">지금 단계 자세히</h3>
      <p class="sub">${cls} ${S[s]}${title ? ` · ${title}` : ""} 기준이에요. 위 단계 표시줄을 누르면 다른 단계로 바뀌어요.</p>
      <div class="panels">
        <div class="panel wide"><h3>${g.next ? "다음 승급 조건" : "지금 마지막 단계"}</h3><p class="para">${next}</p></div>
        <div class="panel"><h3>갈 사냥터</h3>${list(g.grounds)}${tipRow ? `<div class="tips"><b>유저들이 꼽은 곳</b>${tipRow.c[1]}</div>` : ""}${discRow ? `<div class="tips"><b>#${cls} 채널에서</b>${discRow.c[1]}</div>` : ""}
          <button class="linkbtn" type="button" data-nav="${myBand() ? "hunt-" + myBand() : "hunt"}">사냥터 도감에서 한 줄씩 보기 →</button></div>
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
      <p class="sub">${cls} ${S[s]} 기준이에요. 누르면 가이드의 영상 도감에서 그 영상을 펼쳐요. 영상 뒤에 바뀐 내용은 위 글과 「패치 기록」을 따르세요.</p>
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
        : `<button class="btn primary" type="button" data-nav="me">「내 캐릭터」로 가기 →</button>`}</div>`;
  }

  /* ---------- 도감 카드(퀘스트 도감 · 가이드 › 주제 카드) ----------
     카드 자료는 CONTENT.kb예요(ia.py). 받는 곳(w)이 있는 카드는 퀘스트 도감의 한 줄, 없는 카드는 가이드 › 직업·주제의 주제 카드예요. */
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
    if (cs.length) out.push(`<div class="kc-lede"><b>「내 캐릭터」 오늘 할 일에서</b>${cs.map((x) => `<div>${x.text}</div>`).join("")}</div>`);
    if (c.w) out.push(ansQuest(c));
    if (c.once) {
      out.push(`<h4 class="kc-k">한 번만 하는 퀘스트 · ${esc(c.once.note)}</h4><dl class="kc-facts">${c.once.head.map((h, i) => `<dt>${h}</dt><dd>${c.once.c[i]}</dd>`).join("")}</dl>`);
    }
    if (c.blocks.length) out.push((c.w ? `<h4 class="kc-k">보상 · 하는 법 · 자세히</h4>` : "") + blocks(c.blocks));
    if (c.faq.length) {
      out.push(`<h4 class="kc-k">묻고 답하기 ${c.faq.length}개</h4><div class="kc-qa">${c.faq.map((i) => faqItem(CONTENT.faq[i], "", false, `kq-${c.key}-`)).join("")}</div>`);
    }
    const rel = [];
    const hunts = GROUNDS.filter((g) => (g.quests || []).includes(c.key));
    if (hunts.length) rel.push(["사냥터", hunts.map((g) => `<a href="#h-${g.key}" data-hunt-go="${g.key}">${g.name}</a>`)]);
    if (c.guides.length) rel.push(["디스코드 공략", c.guides.map((id) => `<a href="#g${id}" data-guide-go="${id}">${GUIDE_BY_ID[id].title}</a>`)]);
    if (c.videos.length) rel.push(["영상", c.videos.map((id) => `<a href="#${id}" data-jump>${esc(byId[id].title)}</a>`)]);
    if (c.rel.length) rel.push(["관련 카드", c.rel.map((k) => `<a href="#k-${k}" data-where-go="${k}">${KB_BY[k].title}</a>`)]);
    if (rel.length) out.push(`<div class="kc-rel">${rel.map(([k, v]) => `<div class="rl"><span class="rk">${k}</span><span class="rv">${v.map((x) => `<span>${x}</span>`).join("")}</span></div>`).join("")}</div>`);
    return out.join("");
  }

  /* ---------- 퀘스트 도감 ---------- */
  // 내 캐릭터가 지금 할 수 있나(조건은 ia.py req_of: 최소 레벨, 승급 단계 구간). 조건이 없으면 할 수 있는 것으로 봐요.
  function canDo(req) {
    if (!req) return true;
    const lv = myLv();
    if (req.st && (state.stage < req.st[0] || state.stage > req.st[1])) return false;
    if (req.lv && lv != null && lv < req.lv) return false;
    return true;
  }
  function cantWhy(req) {
    if (!req || canDo(req)) return "";
    if (req.st && state.stage < req.st[0]) return `${S[req.st[0]]}부터`;
    if (req.st && state.stage > req.st[1]) return `${S[req.st[1]]}까지`;
    return `레벨 ${req.lv}부터`;
  }
  const QUESTS = () => KB.filter((c) => c.w);
  function questMatch(c, q) {
    if (state.questKind !== "all" && QKIND_SLUG[c.w.kind] !== state.questKind) return false;
    if (state.questMine && !canDo(c.req)) return false;
    return !q || (c.search || "").includes(q);
  }
  function questRow(c) {
    const w = c.w, open = state.kbOpen.has(c.key), why = cantWhy(c.req);
    const nd = w.sure === "자료에 없음" ? `<span class="tag none">자료에 없음</span>` : "";
    return `<details class="dx${CHECK_OF[c.key] && !why ? " fit" : ""}" id="k-${c.key}" data-k="${c.key}"${open ? " open" : ""}>
      <summary><span class="dx-n"><b>${c.title}</b></span>
        <span class="dx-c"><span class="lab">받는 NPC</span>${noData(w.npc)}</span>
        <span class="dx-c cut"><span class="lab">위치</span>${noData(w.where)}</span>
        <span class="dx-c cut"><span class="lab">조건</span>${w.cond || "—"}</span>
        <span class="dx-c"><span class="lab">초기화</span>${w.reset || "—"}</span>
        <span class="dx-tags">${why ? `<span class="tag none">${why}</span>` : ""}${sureBadge(w)}${nd}</span></summary>
      <div class="dx-b kc-b">${open ? kbBody(c) : ""}</div></details>`;
  }
  const QUEST_HD = `<div class="dex-hd" aria-hidden="true"><span>이름</span><span>받는 NPC</span><span>위치</span><span>조건</span><span>초기화</span><span>표시</span></div>`;
  function renderQuest() {
    const all = QUESTS();
    const q = norm(state.questQ), qRaw = state.questQ.trim();
    const n = (k) => all.filter((c) => k === "all" || QKIND_SLUG[c.w.kind] === k).length;
    $("quest-kinds").innerHTML = [["all", "", "전체"], ...QKINDS].map(([k, , name]) =>
      `<button class="chip" type="button" data-quest-kind="${k}" aria-pressed="${k === state.questKind}">${name}<span class="n">${n(k)}</span></button>`).join("");
    const who = state.stage > 0 ? S[state.stage] : state.lv != null ? `Lv ${state.lv}` : S[0];
    $("quest-mine").textContent = `내 단계(${who})에서 할 수 있는 것만`;
    $("quest-mine").setAttribute("aria-pressed", String(state.questMine));
    const items = all.filter((c) => questMatch(c, q));
    const groups = QKINDS.map(([k, , name]) => [k, name, items.filter((c) => QKIND_SLUG[c.w.kind] === k)]).filter(([, , a]) => a.length);
    $("quest-list").innerHTML = groups.length ? groups.map(([k, name, a]) =>
      `<section class="kb-sec" id="qs-${k}" aria-label="${name}">${state.questKind === "all" ? `<h3 class="sec">${name} <small>${a.length}개</small></h3>` : ""}${k === "grade" && CONTENT.kbNotes.grade ? `<p class="kb-note">${CONTENT.kbNotes.grade}</p>` : ""}
        <div class="dex-list dex-quest">${QUEST_HD}${a.map(questRow).join("")}</div></section>`).join("")
      : `<p class="empty">${qRaw ? `"${esc(qRaw)}"에 맞는 퀘스트가 없어요.` : "이 조건에 맞는 퀘스트가 없어요."} 종류를 '전체'로 바꾸거나 「필터 지우기」를 눌러 보세요.</p>`;
    $("quest-count").textContent = `${qRaw ? `"${qRaw}" 검색 결과 ` : ""}퀘스트 ${items.length}개 / 전체 ${all.length}개 · 왼쪽에 금빛 줄이 있는 건 오늘 할 일에 들어 있는 것`;
  }

  /* ---------- 가이드 › 직업·주제 (받는 곳이 없는 주제 카드 + 직업 페이지) ---------- */
  function renderKb() {
    if (state.kbClass) return renderClassPage(state.kbClass);
    const secs = CONTENT.kbGroups.map(([k, n]) => {
      const cs = KB.filter((c) => !c.w && c.group === k);
      if (!cs.length && k !== "class") return "";
      const classes = k === "class" ? `<div class="kc-classes">${C.map((c) => `<button class="kc-cls" type="button" data-tab-go="k-class-${SLUG[c]}"><b>${state.picked && c === state.cls ? PXM : ""}${c} 직업 페이지</b><span>${esc(GUIDE.classes[c].role)}${state.picked && c === state.cls ? " · 내 직업" : ""}</span></button>`).join("")}</div>` : "";
      return `<section class="kb-sec" id="kbs-${k}" aria-label="${n}"><h3 class="sec">${n} <small>${cs.length + (k === "class" ? C.length : 0)}개</small></h3>${classes}${cs.map(kbCard).join("")}</section>`;
    });
    // 직업을 맨 앞에 둬요.
    const order = [...secs.filter((x) => x.includes('id="kbs-class"')), ...secs.filter((x) => x && !x.includes('id="kbs-class"'))];
    $("kb-title").textContent = "직업 · 주제";
    $("b-kb").innerHTML = `<p class="win-lead">받는 NPC가 있는 주제는 <a href="#quest" data-tab-go="quest">퀘스트 도감</a>에 있어요.</p>${order.join("")}`;
  }

  /* ---------- 사냥터 도감 ---------- */
  function inBand(g, b) {
    if (b === "all") return true;
    if (BAND_LV[b]) return !!g.lv && g.lv[0] <= BAND_LV[b][1] && g.lv[1] >= BAND_LV[b][0];
    const st = Number(b.slice(1));
    if (st === 0) return !!g.lv && g.lv[1] >= 99;
    return !!g.st && g.st[0] <= st && st <= g.st[1];
  }
  // 맞는 직업: 항목에 적힌 직업, 없으면 추천 줄의 직업을 모아요. 직업 구분 없는 추천이 하나라도 있으면 "모두".
  function groundCls(g) {
    if (g.cls) return g.cls;
    const recs = g.recs || [];
    if (!recs.length) return null;
    if (recs.some((r) => !r.cls)) return "all";
    return C.filter((c) => recs.some((r) => r.cls.includes(c)));
  }
  // 항목에 직업이 적혀 있으면 그 직업, 추천 줄에서 모은 것이면 「○○ 추천」(다른 직업이 못 간다는 뜻은 아니에요).
  function clsText(g) { const c = groundCls(g); return c === null ? nodata() : c === "all" ? "모든 직업" : c.join(" · ") + (g.cls ? "" : " 추천"); }
  function levelText(g) {
    const out = [];
    if (g.lv) out.push(g.lv[0] === g.lv[1] ? `Lv ${g.lv[0]}` : `Lv ${g.lv[0]}~${g.lv[1]}`);
    if (g.st && g.st[1] > 0) { const a = Math.max(1, g.st[0]); out.push(a === g.st[1] ? S[a] : `${S[a]}~${S[g.st[1]]}`); }
    return out.length ? out.join(" · ") : nodata();
  }
  const GSURE = { "확실": `<span class="wb-sure">확실</span>`, "유저 답": `<span class="wb wb-user" title="운영진 자료에는 없고 유저 글·채팅뿐이에요">유저 답</span>`, "확인 필요": `<span class="wb wb-diff" title="자료끼리 달라요. 펼치면 무엇이 다른지 보여요">자료끼리 다름</span>` };
  function groundMatch(g, q) {
    if (!inBand(g, state.huntBand)) return false;
    if (state.huntCls !== "all") { const c = groundCls(g); if (c === null || (c !== "all" && !c.includes(state.huntCls))) return false; }
    if (state.huntParty !== "all" && g.party !== state.huntParty && g.party !== "둘 다") return false;
    if (state.huntMine && !recFor(g)) return false;
    return !q || (g.search || "").includes(q);
  }
  function groundBody(g) {
    const rec = recFor(g);
    const li = (a) => `<ul class="ul">${a.map((t) => `<li>${t}</li>`).join("")}</ul>`;
    const rows = [
      ["권장", levelText(g)],
      ["들어가는 조건", g.enter || nodata()],
      ["맞는 직업", clsText(g)],
      ["혼자 / 파티", g.party ? (g.party === "둘 다" ? "혼자도, 파티도" : g.party) : nodata()],
      ["PK", g.pk === true ? `<span class="tag pk">PK 사냥터</span>` : g.pk === false ? "아니에요" : nodata()],
      ["가는 길", g.route || nodata()],
      ["나오는 몬스터", g.mobs || nodata()],
      ["나오는 것", g.drops.length ? li(g.drops) : nodata()],
    ];
    const exp = g.exp
      ? `<h4 class="kc-k">몬스터 경험치</h4>${tableHtml({ head: g.exp.head, rows: g.exp.rows.map((c) => ({ c })), note: g.exp.note, min: 420 })}`
      : `<h4 class="kc-k">몬스터 경험치 · 드롭 확률</h4><p class="note">${nodata()} 자료에 몬스터별 경험치나 드롭 확률 표가 없어요.</p>`;
    const rel = [];
    if (g.quests.length) rel.push(["퀘스트 도감", g.quests.map((k) => `<a href="#k-${k}" data-where-go="${k}">${KB_BY[k] ? KB_BY[k].title : k}</a>`)]);
    if (g.videos.length) rel.push(["영상", g.videos.map((id) => `<a href="#${id}" data-jump>${esc(byId[id].title)}</a>`)]);
    if (g.src) rel.push(["출처", [g.src]]);
    rel.push(["확실도", [GSURE[g.sure]]]);
    return `${rec ? `<div class="kc-lede"><b>내 캐릭터(${state.cls} · ${state.stage > 0 ? S[state.stage] : "Lv " + state.lv})에게</b>${rec.why}${rec.w >= 2 ? " · 대안으로 꼽힌 곳" : " · 많이 꼽힌 곳"}</div>` : ""}
      <dl class="kc-facts">${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>
      ${g.conflict ? `<div class="kc-box diff"><b>자료끼리 다른 점</b>${g.conflict}</div>` : ""}
      ${g.tips.length ? `<h4 class="kc-k">팁</h4>${li(g.tips)}` : ""}
      ${exp}
      <div class="kc-rel">${rel.map(([k, v]) => `<div class="rl"><span class="rk">${k}</span><span class="rv">${v.map((x) => `<span>${x}</span>`).join("")}</span></div>`).join("")}</div>`;
  }
  function groundRow(g) {
    const rec = recFor(g), open = state.huntOpen.has(g.key);
    return `<details class="dx${rec ? " fit" : ""}" id="h-${g.key}" data-h="${g.key}"${open ? " open" : ""}>
      <summary><span class="dx-n"><b>${g.name}${rec ? `<span class="tag fit">내 캐릭터</span>` : ""}</b><small>${g.sum}</small></span>
        <span class="dx-c"><span class="lab">권장</span>${levelText(g)}</span>
        <span class="dx-c"><span class="lab">직업</span>${clsText(g)}</span>
        <span class="dx-c"><span class="lab">인원</span>${g.party ? (g.party === "둘 다" ? "혼자·파티" : g.party) : nodata("없음")}</span>
        <span class="dx-c"><span class="lab">PK</span>${g.pk === true ? `<span class="tag pk">PK</span>` : g.pk === false ? "아님" : nodata("없음")}</span>
        <span class="dx-tags">${GSURE[g.sure]}</span></summary>
      <div class="dx-b">${open ? groundBody(g) : ""}</div></details>`;
  }
  const HUNT_HD = `<div class="dex-hd" aria-hidden="true"><span>사냥터</span><span>권장 레벨·승급</span><span>맞는 직업</span><span>인원</span><span>PK</span><span>확실도</span></div>`;
  function renderHunt() {
    const mine = myBand();
    $("hunt-bands").innerHTML = BANDS.map(([b, n]) =>
      `<button class="chip${b === mine ? " fit" : ""}" type="button" data-hunt-band="${b}" aria-pressed="${b === state.huntBand}">${n}${b === mine ? " · 내 구간" : ""}<span class="n">${GROUNDS.filter((g) => inBand(g, b)).length}</span></button>`).join("");
    $("hunt-cls").innerHTML = [["all", "전체"], ...C.map((c) => [c, c])].map(([k, n]) =>
      `<button class="chip${k === state.cls ? " fit" : ""}" type="button" data-hunt-cls="${k}" aria-pressed="${k === state.huntCls}">${n}${k === state.cls ? " · 내 직업" : ""}</button>`).join("");
    $("hunt-party").innerHTML = [["all", "전체"], ["혼자", "혼자"], ["파티", "파티"]].map(([k, n]) =>
      `<button class="chip" type="button" data-hunt-party="${k}" aria-pressed="${k === state.huntParty}">${n}</button>`).join("");
    const who = state.stage > 0 ? `${state.cls} · ${S[state.stage]}` : state.lv != null ? `${state.cls} · Lv ${state.lv}` : null;
    $("hunt-mine").textContent = who ? `내 캐릭터(${who})에 맞는 곳만` : "내 캐릭터에 맞는 곳만 (레벨을 넣어야 해요)";
    $("hunt-mine").setAttribute("aria-pressed", String(state.huntMine));
    const q = norm(state.huntQ), qRaw = state.huntQ.trim();
    const items = GROUNDS.filter((g) => groundMatch(g, q));
    $("hunt-list").innerHTML = items.length
      ? `<div class="dex-list dex-hunt">${HUNT_HD}${items.map(groundRow).join("")}</div>`
      : `<p class="empty">${qRaw ? `"${esc(qRaw)}"에 맞는 사냥터가 없어요.` : state.huntMine && !who ? "승급 전 캐릭터는 레벨을 넣어야 맞는 곳을 골라 드려요. 「내 캐릭터」 화면에서 레벨을 넣어 보세요." : "이 조건에 맞는 사냥터가 자료에 없어요."} 구간을 '전체'로 바꾸거나 「필터 지우기」를 눌러 보세요.</p>`;
    const fits = items.filter(recFor).length;
    $("hunt-count").textContent = `${qRaw ? `"${qRaw}" 검색 결과 ` : ""}사냥터 ${items.length}곳 / 전체 ${GROUNDS.length}곳${fits ? ` · 내 캐릭터에 맞는 곳 ${fits}곳(금빛 줄)` : ""}`;
    $("hunt-notes").innerHTML = CONTENT.groundNotes
      ? `<details class="more"><summary><span>사냥 공통 규칙 ${CONTENT.groundNotes.length}줄 (배극 채널 · 두루마리 · 그룹 보너스 · /타이머)</span></summary><div class="more-b"><ul class="ul">${CONTENT.groundNotes.map((t) => `<li>${t}</li>`).join("")}</ul>
        <p class="tnote">권장 구간과 「많이 꼽힌 곳」은 공지·영상과 디스코드 유저 답을 모은 것이에요. 「유저 답」 표시가 붙은 줄은 공지에 없는 내용이에요. 비어 있는 칸은 자료에 없어서 비워 뒀어요.</p></div></details>` : "";
  }
  function openGround(key) {
    const g = GROUND_BY[key];
    if (!g) return false;
    closeTerm();
    state.view = "hunt";
    if (!groundMatch(g, norm(state.huntQ))) {
      state.huntQ = ""; $("hunt-q").value = "";
      state.huntCls = "all"; state.huntParty = "all"; state.huntMine = false;
      if (!inBand(g, state.huntBand)) state.huntBand = "all";
    }
    state.huntOpen.add(key);
    renderView();
    setHash("h-" + key);
    const el = $("h-" + key);
    if (el) { el.scrollIntoView({ behavior: "auto", block: "start" }); flash(el); }
    return true;
  }

  /* ---------- 승급 계산기 ---------- */
  // 경험치 → 체력·마력 환산(content_dex.EXP_RATE). from에서 to까지 모든 구간에 수치가 있어야 값을 돌려줘요. 하나라도 비면 null.
  function expNeeded(stat, from, to, cls) {
    if (to <= from) return { exp: 0, src: "" };
    const rates = CONTENT.expRate.filter((r) => r.stat === stat && (!r.cls || r.cls.includes(cls))).sort((a, b) => a.lo - b.lo);
    let at = from, exp = 0;
    const src = new Set();
    while (at < to) {
      const r = rates.find((x) => x.lo <= at && (x.hi == null || at < x.hi));
      if (!r) return null;
      const end = Math.min(to, r.hi == null ? to : r.hi);
      exp += ((end - at) / r.per) * r.exp;
      src.add(r.src);
      at = end;
    }
    return { exp, src: [...src].join(" ") };
  }
  function calcReq(q, cur, cls, rate) {
    let more = "";
    if (cur != null && cur < q.v) {
      const need = expNeeded(q.stat, cur, q.v, cls);
      if (need) {
        const hours = rate ? need.exp / (rate * 1e8) : null;
        more = `<div class="pg-n" data-exp="${Math.round(need.exp)}">필요한 경험치 약 <b>${man(need.exp)}</b>(십억경 ${fmtN(Math.ceil(need.exp / 1e9))}개) ${need.src}${hours != null ? ` · 시간당 ${fmtN(rate)}억이면 약 <b>${hours >= 10 ? fmtN(hours) : Math.round(hours * 10) / 10}시간</b> ${chip("calc", "계산")}` : " · 시간당 경험치를 넣으면 예상 시간이 나와요"}</div>`;
      } else {
        more = `<div class="pg-n">필요한 경험치 ${nodata()} 이 구간(${q.stat} ${man(cur)} → ${man(q.v)})의 환산 수치가 자료에 없어요.</div>`;
      }
    }
    return reqBar(q, cur).replace(/<\/div>$/, more + "</div>");
  }
  function renderCalc() {
    if (!state.calcCls) calcFill();
    const cls = state.calcCls, st = state.calcStage;
    $("calc-cls").innerHTML = C.map((c) => `<button class="opt" type="button" data-calc-cls="${c}" aria-pressed="${c === cls}">${c}</button>`).join("");
    $("calc-stage").innerHTML = S.map((n, i) => `<button class="opt" type="button" data-calc-stage="${i}" aria-pressed="${i === st}">${n}</button>`).join("");
    const same = cls === state.cls && st === state.stage && state.calcHp === state.hp && state.calcMp === state.mp;
    $("calc-note").textContent = same ? "내 캐릭터 값과 같아요." : "내 캐릭터 값과 달라요(여기서 바꿔도 내 캐릭터는 그대로예요).";
    const cards = [];
    for (let to = 1; to < S.length; to++) {
      const pr = promoOf(cls, to), t = titleOf(cls, to);
      const pos = to <= st ? "past" : to === st + 1 ? "next" : "";
      const bars = pr.reqs.map((q) => calcReq(q, q.stat === "체력" ? state.calcHp : state.calcMp, cls, state.calcRate)).join("");
      cards.push(`<section class="calc-st ${pos}" id="calc-${to}" aria-label="${S[to]} 승급">
        <h3>${S[to]} 승급${t ? ` · ${cls} ${esc(t)}` : ""} ${pos === "next" ? `<span class="tag fit">다음 승급</span>` : pos === "past" ? `<span class="tag">지난 단계</span>` : ""}${pr.check ? chip("check", "확인 필요") : ""}</h3>
        <p class="calc-items"><b>내는 것</b> ${CONTENT.promoItems[to]}</p>
        ${bars ? `<div class="calc-grid">${bars}</div>` : `<p class="note">${nodata("체력·마력 기준이 자료에 없음")}</p>`}
        ${pr.note ? `<p class="note">${pr.note}</p>` : ""}</section>`);
    }
    // 다음 승급을 맨 위로, 그 뒤 단계, 마지막에 지난 단계
    const order = [...cards.slice(st), ...cards.slice(0, st)];
    $("calc-out").innerHTML = `${order.join("")}
      <details class="more" open><summary><span>계산 기준 · 경험치 환산</span></summary><div class="more-b">
        <ul class="ul">${[...CONTENT.promoNotes, ...CONTENT.expRateNotes].map((x) => `<li>${x}</li>`).join("")}</ul>
        <p class="tnote">「필요한 경험치」와 「예상 시간」은 운영진 경험치표(2026-12-03 기준)에 있는 구간만 계산하고, 표에 없는 구간은 「자료에 없음」으로 나와요. 시간당 경험치는 게임에서 <code>/타이머 시작</code> → 사냥 → <code>/타이머 종료</code>로 잰 값을 억 단위로 넣어요. ${chip("notice", "공지 11-18")}</p>
      </div></details>`;
  }
  function calcFill() {
    state.calcCls = state.cls; state.calcStage = state.stage; state.calcHp = state.hp; state.calcMp = state.mp;
    const v = (n) => (n == null ? "" : String(n));
    $("calc-hp").value = v(state.calcHp); $("calc-mp").value = v(state.calcMp);
  }

  /* ---------- 가이드 첫 화면 ---------- */
  function renderGuide() {
    const tile = (go, name, n, text) => `<button class="tile" type="button" data-nav="${go}"><b>${name}${n ? `<small>${n}</small>` : ""}</b><span>${text}</span></button>`;
    $("b-guide").innerHTML = `
      <h3 class="sec">처음이라면</h3>
      <div class="hub">${tile("intro", "입문 코스", "5단계", "서버 소개 → 직업 고르기 → 처음 30분 → 1~99 사냥 루트 → 99가 되면. 한 화면에 한 단계씩 읽어요.")}
        ${tile("diff", "봉황은 이게 달라요", `${CONTENT.diff.length}개`, "공식 공지·패치노트가 신규·대신이라고 직접 말한 것.")}
        ${tile("k-class", `${state.cls} 직업 페이지`, state.picked ? "내 직업" : "", "칭호, 승급 단계별 마법·장비, 디스코드 직업 채널에서 모은 운용법.")}
        ${tile("topics", "직업 · 주제 카드", "", "네 직업 페이지와 칼승·풀승, 장비 순서, 무기·방어구 옵션, 돈 벌기, 시세.")}</div>
      <h3 class="sec">출처별 자료</h3>
      <div class="hub">${tile("lib-guides", "디스코드 공략", `${GUIDES.length}개`, "공식 디스코드 #공략 포럼 글의 원문·댓글과 요점 정리, 글 뒤에 바뀐 점.")}
        ${tile("lib-videos", "영상 도감", `${DATA.length}개`, "공식 유튜브 영상을 화면 자막으로 읽어 정리했어요.")}
        ${tile("lib-faq", "질문 모음", `${CONTENT.faq.length}개`, "#질문게시판·#자주묻는질문에서 자주 나온 질문과 답.")}
        ${tile("lib-words", "용어 사전", `${CONTENT.words.length}개`, "채팅과 공략에 나오는 말 풀이.")}
        ${tile("lib-news", "패치 기록", `${CONTENT.news.length}일`, "날짜별 주요 패치와, 영상이 나온 뒤 바뀐 점.")}</div>`;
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
    $("kb-title").textContent = `${cls} 직업 페이지`;
    $("b-kb").innerHTML = `
      <div class="cls-head"><button class="btn small" type="button" data-nav="topics">← 직업 · 주제</button>
        <div class="chips" role="group" aria-label="직업 페이지">${C.map((c) => `<button class="chip" type="button" data-nav="k-class-${SLUG[c]}" aria-pressed="${c === cls}">${c}${state.picked && c === state.cls ? " · 내 직업" : ""}</button>`).join("")}</div></div>
      <div class="hero">
        <div class="hero-top"><h2>${cls}</h2><span class="exp">${esc(k.role)}</span></div>
        <p class="hero-sub">주 능력치 <b>${esc(k.stat)}</b> · 무기 <b>${esc(k.weapon)}</b> · ${mine && state.picked ? "내 직업이에요" : `<button class="linkbtn" type="button" data-cls="${cls}" style="margin:0">${cls}${ro(cls)} 내 직업 바꾸기</button>`}</p>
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
      <p class="tnote">네 직업 칭호 비교와 일격 필살 발동률은 <a href="#k-classcommon" data-where-go="classcommon">직업 공통 카드</a>, 선풍각은 퀘스트 도감의 <a href="#k-sorim" data-where-go="sorim">소림사·선풍각</a> 줄에 있어요. 승급까지 남은 체력·마력은 <a href="#calc" data-tab-go="calc">승급 계산기</a>에서 봐요.</p>
      ${guides.length ? `<h3 class="sec">${cls} 디스코드 공략</h3><ul class="ul">${guides.map((g) => `<li><a href="#g${g.id}" data-guide-go="${g.id}">${g.title}</a> <span class="note">${esc(plain(g.summary))}</span></li>`).join("")}</ul>` : ""}
      <h3 class="sec">${cls} 영상</h3>
      <p class="sub">직업 마법을 다룬 영상이에요. 누르면 가이드의 영상 도감에서 펼쳐요.</p>
      ${pickRow(videoPicks, cls)}`;
  }

  /* ---------- 가이드 › 디스코드 공략 · 영상 도감 · 질문 모음 · 용어 사전 · 패치 기록 (옛 자료실) ---------- */
  function renderLib() {
    LIBS.forEach(([k]) => { $("ls-" + k).hidden = k !== state.lib; });
    $("lib-title").textContent = LIB_NAME[state.lib];
    ({ guides: renderGuides, videos: renderVideos, faq: renderFaq, words: renderWords, news: renderNews })[state.lib]();
  }
  function faqItem(f, qRaw, open, pre) {
    return `<details class="qa ${hitCls(f)}" id="${pre}${f.i}"${open ? " open" : ""}>
      <summary><span>${highlight(f.q, qRaw)}</span>${hitBadge(f)}</summary>
      <div class="qa-a">${ansFaq(f, qRaw)}</div>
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
    $("faq-list").innerHTML = html || `<p class="empty">"${esc(qRaw)}"에 맞는 질문이 없어요. 다른 낱말로 찾거나 「찾기」에서 전체 검색을 써 보세요.</p>`;
    $("faq-count").textContent = q ? `"${qRaw}" 검색 결과 ${items.length}개` : `질문 ${items.length}개`;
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
    $("word-list").innerHTML = html || `<p class="empty">"${esc(qRaw)}"는 사전에 없어요. 「질문 모음」이나 「찾기」에서 찾아보세요.</p>`;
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
    // 직업을 안 골랐으면(전체) 모든 직업 내용을 보여요.
    const other = state.picked ? d.bullets.filter((b) => b.cls && b.cls !== state.cls) : [];
    const showOther = state.others.has(d.id) || (ql && other.some((b) => bulletText(b).includes(ql)));
    const shown = showOther || !state.picked ? d.bullets : d.bullets.filter((b) => !b.cls || b.cls === state.cls);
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
  // 결과 순서: 답 카드가 되는 것(퀘스트 줄 · 질문)이 먼저, 그다음 사냥터 · 읽을거리 · 공략 · 영상 · 패치.
  const SR_TYPES = [["quest", "퀘스트"], ["faq", "질문"], ["hunt", "사냥터"], ["topic", "직업·주제"], ["intro", "입문 코스"], ["words", "용어"], ["guides", "디스코드 공략"], ["videos", "영상"], ["news", "패치"], ["calc", "계산기"], ["me", "내 캐릭터"]];
  const SR_NAME = Object.fromEntries(SR_TYPES);
  let INDEX = null;
  function buildIndex() {
    const out = [];
    const add = (type, kicker, title, parts, go) => {
      const text = bare(deepText(parts).join(" · "));
      const t = bare(title);
      out.push({ type, kicker, title: t, text, go, nt: norm(t), nx: norm(text) });
    };
    GROUNDS.forEach((g) => add("hunt", "사냥터 · " + bare(levelText(g)), g.name, [g.region, g.sum, g.enter, g.route, g.mobs, g.drops, g.exp, g.tips, g.conflict, g.recs], "h-" + g.key));
    KB.forEach((c) => add(c.w ? "quest" : "topic", c.w ? "퀘스트 · " + QKIND_NAME[QKIND_SLUG[c.w.kind]] : "주제 카드 · " + GROUP_NAME[c.group], c.title, [c.sum, c.w, c.once, c.blocks, (CHECK_OF[c.key] || []).map((x) => x.text)], "k-" + c.key));
    C.forEach((cls) => add("topic", "직업", `${cls} 직업 페이지`, [GUIDE.classes[cls], CONTENT.classDisc[cls], CONTENT.classExtra[cls]], "k-class-" + SLUG[cls]));
    add("calc", "계산기", "승급 계산기 (승급 조건 · 남은 체력·마력)", [CONTENT.promo, CONTENT.promoItems, CONTENT.promoNotes, CONTENT.expRate, CONTENT.expRateNotes], "calc");
    CONTENT.intro.forEach((st) => add("intro", "입문 코스", `${CIRC[st.id]} ${st.title}`, [st.blocks], "intro-" + st.id));
    const T = CONTENT.today;
    add("me", "내 캐릭터", "하루 1회 콘텐츠 보상", [T.reward], "me#fold-reward");
    T.folds.forEach((f) => add("me", "내 캐릭터", f.title, [f.blocks, f.id === "route" ? [CONTENT.route, T.groundTips] : []], "me#fold-" + f.id));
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
  const SR_SHOW = 6, SR_ANS = 3;
  // 찾기 화면(v-home) 안, 검색 칸 바로 아래에 그려요. 맨 위는 답 카드(제목이 맞는 퀘스트 줄·질문부터 SR_ANS개), 그 아래는 종류별 목록.
  function renderSearch() {
    const q = state.sq.trim();
    const res = searchAll(q);
    lastResults = res;
    const re = qRe(q), nq = norm(q);
    const ansHits = res.filter((r) => r.type === "quest" || r.type === "faq");
    // 답 카드 순서: 이름이 검색어와 같은 것(괄호 안 설명은 빼고 견줘요) → 검색어로 시작 → 이름에 들어 있음 → 본문에만 있음.
    const rk = (r) => { const t = r.nt.replace(/\(.*?\)/g, ""); return t === nq ? 0 : t.startsWith(nq) ? 1 : r.nt.includes(nq) ? 2 : 3; };
    const top = ansHits.map((r, i) => ({ r, i })).sort((a, b) => rk(a.r) - rk(b.r) || a.i - b.i).slice(0, SR_ANS).map((x) => x.r);
    const cards = top.map((r) => {
      const quest = /^k-(\w+)$/.exec(r.go), faq = /^faq-(\d+)$/.exec(r.go);
      if (quest && KB_BY[quest[1]] && KB_BY[quest[1]].w) return ansQuest(KB_BY[quest[1]], { head: true, more: true });
      if (faq && CONTENT.faq[Number(faq[1])]) return ansFaq(CONTENT.faq[Number(faq[1])], "", { head: true });
      return "";
    }).join("");
    const rest = res.filter((r) => !top.includes(r));
    const groups = SR_TYPES.map(([t, n]) => [t, n, rest.filter((r) => r.type === t)]).filter(([, , a]) => a.length);
    $("b-search").innerHTML = `<div class="sr-top"><p class="sr-head" id="sr-head">${res.length
      ? `"${esc(q)}" · ${res.length}개를 찾았어요.`
      : `"${esc(q)}"에 맞는 내용이 없어요. 낱말을 줄이거나 다른 말로 찾아보세요.`}</p>
      ${cards ? `<div class="sr-ans" id="sr-ans">${cards}</div>` : ""}</div>
      ${groups.length > 1 ? `<div class="sr-jump">${groups.map(([t, n, a]) => `<button class="chip" type="button" data-sr-jump="${t}">${n}<span class="n">${a.length}</span></button>`).join("")}</div>` : ""}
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
    if (state.view !== "search") state.sMore.clear();
    state.view = "search";
    state.back = null;
    renderView();
    if (!keepScroll) scrollTo({ top: 0, behavior: "auto" });
  }
  // 검색 칸을 비우면 찾기 화면으로 돌아가요(칸은 그대로 있어서 치던 자리가 유지돼요).
  function endSearch() { go("home"); }
  // 검색할 자료를 미리 받기 시작해요(실패는 실제로 찾을 때 알려요).
  function prefetch(parts) { if (LAZY) parts.forEach((p) => fetchPart(p).catch(() => {})); }
  function runSearch(word) {
    $("sq").value = word;
    state.sq = word;
    clearTimeout(sqTimer);
    withParts(NEED.search, () => { if (state.sq.trim()) showSearch(false); });
  }

  /* ---------- 출처: 문장마다 붙은 칩을 카드마다 「출처 N곳」 하나로 접어요. 「확인 필요」와 「받는 곳」 칩은 그대로 둬요. ---------- */
  const SRC_RE = /\s*<(span|a) class="src(?! s-check| s-where)[^"]*"[^>]*>[^<]*<\/\1>/g;
  function splitSrc(html) {
    const chips = [], seen = new Set();
    const body = String(html || "").replace(SRC_RE, (m) => {
      const k = plain(m).trim() + (/href="([^"]*)"/.exec(m) || ["", ""])[1];
      if (!seen.has(k)) { seen.add(k); chips.push(m.trim()); }
      return "";
    });
    return { body, chips };
  }
  const srcFold = (chips) => (chips.length ? `<details class="srcfold"><summary>출처 ${chips.length}곳</summary><p>${chips.join("")}</p></details>` : "");
  // 그려진 화면에서 아직 안 접힌 칩을 가까운 카드(없으면 그 문단·목록 뒤)에 모아요. 화면이 바뀔 때마다 불려요.
  const FOLD_BOX = ".ans, .diff-i, .dcard, .card2, .panel, .callout, .tl-b, .nextbox, .word, .cw-body, .more-b, .fold-b, .kc-box, .kc-lede, .gd-pane, .calc-st, .steps > li, .news > li, .newsmini > li";
  function foldSources(root) {
    const chips = [...root.querySelectorAll(".src")].filter((c) => !c.classList.contains("s-check") && !c.classList.contains("s-where") && !c.closest(".srcfold, summary, .legend"));
    if (!chips.length) return;
    const groups = new Map();
    chips.forEach((c) => {
      const box = c.closest(FOLD_BOX);
      const after = box ? null : c.closest("ul, ol, .table-box, dl, p, h3, h4, div");
      const key = box || after;
      if (!key) return;
      if (!groups.has(key)) groups.set(key, { box, after, chips: [] });
      groups.get(key).chips.push(c);
    });
    groups.forEach(({ box, after, chips: cs }) => {
      let f = box ? [...box.children].find((x) => x.classList.contains("srcfold"))
        : (after.nextElementSibling && after.nextElementSibling.classList.contains("srcfold") ? after.nextElementSibling : null);
      if (!f) {
        f = document.createElement("details");
        f.className = "srcfold";
        f.innerHTML = "<summary></summary><p></p>";
        if (box) box.appendChild(f); else after.after(f);
      }
      const list = f.querySelector("p");
      const keyOf = (x) => x.textContent.trim() + (x.getAttribute("href") || "");
      const have = new Set([...list.children].map(keyOf));
      cs.forEach((c) => { const k = keyOf(c); if (have.has(k)) c.remove(); else { have.add(k); list.appendChild(c); } });
      f.querySelector("summary").textContent = `출처 ${list.children.length}곳`;
    });
  }

  /* ---------- 답 카드: 질문 → 짧은 답 → 「확인 필요」 → 어디서(누구에게·위치·조건) → 유튜브·디스코드 원문 → 출처 N곳 ---------- */
  // 원문 바로가기. 유튜브는 영상으로 바로, 디스코드는 공략 글이면 그 글로, 공지·패치노트·질문게시판이면 서버까지만 가요.
  function origLinks(vids, gids, chips) {
    const out = [];
    const v = (vids || []).find((id) => byId[id]);
    if (v) out.push(`<a href="${ytUrl(v)}" target="_blank" rel="noopener"><span>유튜브 원문</span><b>${esc(byId[v].title)} ↗</b></a>`);
    const g = (gids || []).map((id) => GUIDE_BY_ID[id]).find((x) => x && x.url);
    if (g) out.push(`<a href="${g.url}" target="_blank" rel="noopener"><span>디스코드 원문</span><b>${bare(g.title)} ↗</b></a>`);
    else {
      const label = (chips || []).map((c) => plain(c).trim()).find((t) => /^(공지|FAQ|운영진|운영|질문게시판|유저)/.test(t));
      if (label) out.push(`<a href="${CONTENT.discord}" target="_blank" rel="noopener"><span>디스코드 원문</span><b>${label} ↗</b></a>`);
    }
    return out.join("");
  }
  const whereRows = (rows) => `<dl class="ans-where">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
  // 퀘스트 도감 한 줄(받는 곳이 있는 카드). o.head: 종류와 이름을 카드 안에 적어요(검색 결과). o.more: 도감으로 가는 버튼.
  function ansQuest(c, o) {
    o = o || {};
    const w = c.w, src = splitSrc(w.src);
    const rows = [["누구에게", noData(w.npc)], ["위치", noData(w.where)]];
    if (w.cond) rows.push(["조건", w.cond]);
    if (c.key === "tb") {
      const t = WHERE_BY[CONTENT.stageTb[state.stage]];
      if (t) rows.push([`${S[state.stage]} 토벌대장`, `${t.npc} · ${t.where}`]);
    }
    if (w.reset) rows.push(["초기화", w.reset]);
    const diff = w.conflict || (w.sure === "확인 필요" ? w.detail : "");
    const check = w.sure === "확인 필요" || w.conflict ? `<p class="ans-check"><b>확인 필요</b>${diff || "자료끼리 달라요."}</p>` : "";
    const note = w.sure === "유저 답" ? `<p class="ans-note">운영진 자료에는 없고 유저 답만 있어요.</p>` : w.sure === "자료에 없음" ? `<p class="ans-note">받는 곳이 자료에 없어요.</p>` : "";
    const extra = src.body.trim();
    return `<article class="ans">
      ${o.head ? `<p class="ans-who">퀘스트 · ${QKIND_NAME[QKIND_SLUG[w.kind]]}</p><h3>${c.title}</h3>` : ""}
      <p class="ans-a${w.how ? "" : " none"}">${w.how || "하는 법은 자료에 없어요."}</p>
      ${check}${note}
      ${whereRows(rows)}
      ${w.detail && w.detail !== diff ? `<p class="ans-note">${w.detail}</p>` : ""}
      <p class="ans-orig">${origLinks(c.videos, c.guides, src.chips)}${o.more ? `<button type="button" data-where-go="${c.key}"><span>더 보기</span><b>퀘스트 도감에서 자세히 →</b></button>` : ""}</p>
      ${src.chips.length ? srcFold(src.chips) : extra ? `<details class="srcfold"><summary>출처</summary><p>${extra}</p></details>` : ""}
    </article>`;
  }
  // 질문 하나. 답에 받는 곳 칩([어디:키])이 있으면 그 퀘스트 줄의 「어디서」를 같이 펼쳐요.
  function ansFaq(f, qRaw, o) {
    o = o || {};
    const s = splitSrc(f.a);
    const keys = [...s.body.matchAll(/data-where-go="(\w+)"/g)].map((m) => m[1]).filter((k) => WHERE_BY[k]);
    const body = s.body.replace(/\s*<a class="src s-where go"[^>]*>[^<]*<\/a>/g, "");
    const w = keys.length ? WHERE_BY[keys[0]] : null;
    const rows = w ? [["누구에게", noData(w.npc)], ["위치", noData(w.where)], ...(w.cond ? [["조건", w.cond]] : []), ...(w.reset ? [["초기화", w.reset]] : [])] : [];
    const vids = [...f.a.matchAll(/href="#([\w-]{11})" data-jump/g)].map((m) => m[1]);
    const gids = [...f.a.matchAll(/data-guide-go="(\d+)"/g)].map((m) => m[1]);
    const orig = origLinks(vids, gids, s.chips) + (w ? `<button type="button" data-where-go="${keys[0]}"><span>어디서</span><b>${w.name} →</b></button>` : "");
    return `<article class="ans">
      ${o.head ? `<p class="ans-who">질문 · ${f.topic}</p><h3>${f.q}</h3>` : ""}
      <div class="ans-a">${highlight(body, qRaw)}</div>
      ${rows.length ? whereRows(rows) : ""}
      ${orig ? `<p class="ans-orig">${orig}</p>` : ""}
      ${srcFold(s.chips)}
    </article>`;
  }

  /* ---------- 찾기(첫 화면): 약속 → 길잡이에게 묻기 → 둘러보기 → 자주 찾는 질문 · 봉황은 이게 달라요 · 최근 바뀐 것 ---------- */
  const srcText = (h) => [...String(h).matchAll(/>([^<]+)<\/(?:span|a)>/g)].map((m) => m[1]).join(" · ");
  function renderHome() {
    const H = CONTENT.home, n = H.counts;
    $("home-ex").innerHTML = `<span>예시</span>${H.examples.map((w) => `<button class="chip" type="button" data-ex="${esc(w)}">${esc(w)}</button>`).join("")}`;
    $("home-quick").innerHTML = [["intro", "처음이에요", "입문 코스 5편"], ["hunt", "사냥터", `${n.hunt}곳`], ["quest", "퀘스트·하루 일", `${n.quest}개`], ["calc", "승급 계산기", "1~5차"], ["topics", "직업·주제", "네 직업"]]
      .map(([r, t, c]) => `<a href="#${r}" data-nav="${r}">${t} <b>${c}</b></a>`).join("");
    const win = (id, title, body) => `<section class="win" id="${id}" aria-label="${title}"><div class="win-tb"><h2>${title}</h2><i class="win-x" aria-hidden="true"></i></div><div class="win-b">${body}</div></section>`;
    const faq = H.faq.map((f) => `<li><a class="q" href="#faq-${f.i}" data-tab-go="faq-${f.i}">${f.q}</a><p class="x">${f.a}</p></li>`).join("");
    const diff = CONTENT.diff.slice(0, CONTENT.diffHome).map((d) => `<li><a class="q" href="#diff-${d.key}" data-tab-go="diff-${d.key}">${d.title}</a><p class="x">${d.text}</p><p class="s">${srcText(d.src)}</p></li>`).join("");
    const recent = H.recent.map((r) => `<li><p class="d">${r.d}</p><a class="q" href="#n-${r.d}" data-tab-go="lib-news#n-${r.d}">${r.t}</a><p class="x">${r.x}</p></li>`).join("");
    $("home-cols").innerHTML =
      win("hw-faq", "자주 찾는 질문", `<ul class="hl">${faq}</ul><a class="hl-more" href="#lib-faq" data-nav="lib-faq">질문 ${n.faq}개 모두 보기</a>`)
      + win("hw-diff", "봉황은 이게 달라요", `<p class="hl-sub">공식 공지·패치노트가 「신규」「대신」이라고 직접 말한 것만 모았어요.</p><ul class="hl">${diff}</ul><a class="hl-more" href="#diff" data-nav="diff">${CONTENT.diff.length}개 모두 보기</a>`)
      + win("hw-news", "최근 바뀐 것", `<ul class="hl">${recent}</ul><a class="hl-more" href="#lib-news" data-nav="lib-news">패치 기록 모두 보기</a>`);
    $("b-search").innerHTML = "";
  }
  /* ---------- 봉황은 이게 달라요(전체 목록). 자료는 content_diff.py ---------- */
  function renderDiff() {
    $("b-diff").innerHTML = `<p class="win-lead">공식 공지·패치노트·자주묻는질문이 「신규」「추가」「대신」「이제부터」라고 직접 말한 것만 모았어요. 옛 바람 자료나 짐작으로 견준 말은 넣지 않았어요.</p>
      <ul class="diff-list">${CONTENT.diff.map((d) => `<li class="diff-i" id="diff-${d.key}"><h3>${d.title}</h3><p>${d.text}</p>
        <p class="diff-said"><b>공식 글이 한 말</b>${d.said}</p>${d.to ? `<p class="diff-to">${d.to}</p>` : ""}${srcFold(splitSrc(d.src).chips)}</li>`).join("")}</ul>`;
  }

  /* ---------- 메뉴: 위쪽 가로 메뉴(넓은 화면) · 아래 탭바(좁은 화면) · 가이드 하위 탭 ---------- */
  const menuOf = (v) => MENU_OF[v] || null;
  // 지금 화면의 가이드 하위 탭 주소
  function guideTab() {
    return state.view === "guide" ? "guide" : state.view === "intro" ? "intro" : state.view === "kb" ? "topics" : state.view === "diff" ? "diff" : state.view === "lib" ? "lib-" + state.lib : null;
  }
  function renderNav() {
    const cur = menuOf(state.view);
    $("nav").innerHTML = MENUS.map(([m, n]) => `<button class="nv" type="button" data-nav="${m}" aria-current="${m === cur ? "page" : "false"}">${n}</button>`).join("");
    document.querySelectorAll("#tabbar [data-nav]").forEach((b) => b.setAttribute("aria-current", b.dataset.nav === cur ? "page" : "false"));
    // 내 직업으로 거르기: 전체(안 고름)거나 직업 하나. 승급·레벨·체력·마력은 「내 캐릭터」 화면에서 넣어요.
    const js = $("job-sel");
    if (!js.options.length) js.innerHTML = `<option value="">전체</option>${C.map((c) => `<option value="${c}">${c}</option>`).join("")}`;
    js.value = state.picked ? state.cls : "";
    const gt = guideTab();
    $("guide-tabs").hidden = cur !== "guide";
    $("guide-tabs").innerHTML = cur !== "guide" ? "" : GTABS.map(([r, n]) =>
      `<button class="subtab" type="button" role="tab" id="gt-${r.replace("lib-", "")}" data-nav="${r}" aria-selected="${r === gt}" tabindex="${r === gt ? 0 : -1}">${n}</button>`).join("");
    const mt = state.view === "calc" ? "calc" : "me";
    $("me-tabs").hidden = cur !== "me";
    $("me-tabs").innerHTML = cur !== "me" ? "" : METABS.map(([r, n]) =>
      `<button class="subtab" type="button" role="tab" id="mt-${r}" data-nav="${r}" aria-selected="${r === mt}" tabindex="${r === mt ? 0 : -1}">${n}</button>`).join("");
  }

  /* ---------- Routing ---------- */
  const RENDER = { home: renderHome, me: renderMe, hunt: renderHunt, quest: renderQuest, calc: renderCalc, guide: renderGuide, intro: renderIntro, kb: renderKb, diff: renderDiff, lib: renderLib, search: renderSearch };
  function renderView() {
    // 검색 결과는 찾기 화면 안에 그려요(검색 칸이 그대로 있어야 치던 글자가 안 끊겨요).
    const searching = state.view === "search", sec = searching ? "home" : state.view;
    VIEWS.forEach((v) => { $("v-" + v).hidden = v !== sec; });
    $("v-home").classList.toggle("searching", searching);
    renderNav();
    if (searching && !$("home-ex").innerHTML) renderHome();
    RENDER[state.view]();
    foldSources($("views"));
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
      case "home": case "search": return "home";
      case "me": return "me";
      case "diff": return "diff";
      case "hunt": return state.huntBand === "all" ? "hunt" : "hunt-" + state.huntBand;
      case "quest": return state.questKind === "all" ? "quest" : "quest-" + state.questKind;
      case "calc": return "calc";
      case "guide": return "guide";
      case "intro": return "intro-" + state.introStep;
      case "kb": return state.kbClass ? "k-class-" + SLUG[state.kbClass] : "topics";
      case "lib": return "lib-" + state.lib;
      default: return "home";
    }
  }
  function routeLabel() {
    switch (state.view) {
      case "home": return "찾기";
      case "me": return "내 캐릭터";
      case "diff": return "봉황은 이게 달라요";
      case "hunt": return state.huntBand === "all" ? "사냥터 도감" : `사냥터 도감 ${BAND_NAME[state.huntBand]}`;
      case "quest": return state.questKind === "all" ? "퀘스트 도감" : `퀘스트 도감 ${QKIND_NAME[state.questKind]}`;
      case "calc": return "승급 계산기";
      case "guide": return "가이드";
      case "intro": return `입문 코스 ${CIRC[state.introStep]} ${CONTENT.intro[state.introStep - 1].title}`;
      case "kb": return state.kbClass ? `${state.kbClass} 직업 페이지` : "직업 · 주제";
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
    if (h === "home") view = "home";
    else if (h === "me") view = "me";
    else if (h === "diff") view = "diff";
    else if ((m = /^diff-(\w+)$/.exec(h)) && CONTENT.diff.some((d) => d.key === m[1])) { view = "diff"; focus = focus || h; }
    else if (h === "hunt") { view = "hunt"; set = () => { state.huntBand = "all"; }; }
    else if ((m = /^hunt-(\w+)$/.exec(h)) && BAND_NAME[m[1]]) { view = "hunt"; set = () => { state.huntBand = m[1]; }; }
    else if (h === "quest") { view = "quest"; set = () => { state.questKind = "all"; }; }
    else if ((m = /^quest-(\w+)$/.exec(h)) && QKIND_NAME[m[1]]) { view = "quest"; set = () => { state.questKind = m[1]; }; }
    else if (h === "calc") view = "calc";
    else if (h === "guide") view = "guide";
    else if ((m = /^intro(?:-([1-5]))?$/.exec(h))) { view = "intro"; if (m[1]) set = () => { state.introStep = Number(m[1]); }; }
    else if (h === "topics") { view = "kb"; set = () => { state.kbClass = null; }; }
    else if ((m = /^k-class(?:-(\w+))?$/.exec(h))) { view = "kb"; set = () => { state.kbClass = (m[1] && SLUG_CLS[m[1]]) || state.cls; }; }
    else if ((m = /^lib-(\w+)$/.exec(h)) && LIB_NAME[m[1]]) { view = "lib"; set = () => { state.lib = m[1]; }; }
    else {
      const card = /^(?:k|wh)-(\w+)$/.exec(h);
      const ground = /^h-(\w+)$/.exec(h);
      const faq = /^faq-(\d+)$/.exec(h);
      const word = /^w-(\d+)$/.exec(h);
      if (card && KB_BY[card[1]]) act = () => openCard(card[1]);
      else if (ground && GROUND_BY[ground[1]]) act = () => openGround(ground[1]);
      else if (guideHash(h)) act = () => openGuide(guideHash(h));
      else if (byId[h]) act = () => jumpTo(h);
      else if (faq && CONTENT.faq[Number(faq[1])]) act = () => openFaq(Number(faq[1]));
      else if (word && CONTENT.words[Number(word[1])]) act = () => openWordAt(Number(word[1]));
      if (!act) return false;
    }
    // 그 화면에 쓸 자료를 아직 안 받았으면 받은 뒤에 다시 와요. 그사이 다른 곳으로 가면 이 이동은 버려요.
    const seq = ++goSeq;
    if (later(needOf(h), () => { if (seq === goSeq) go(route, opts); })) return true;
    closeTerm();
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
  }
  // 카드 하나 열기: 받는 곳이 있는 카드는 퀘스트 도감, 없는 주제 카드는 가이드 › 직업·주제에서 펼쳐요.
  function openCard(key) {
    const c = KB_BY[key];
    if (c.w) {
      state.view = "quest";
      if (!questMatch(c, norm(state.questQ))) {
        state.questQ = ""; $("quest-q").value = "";
        state.questMine = false;
        if (state.questKind !== "all" && QKIND_SLUG[c.w.kind] !== state.questKind) state.questKind = "all";
      }
    } else {
      state.view = "kb";
      state.kbClass = null;
    }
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
    if (t.closest("#back-btn")) { goBack(); return; }
    if (t.closest("#load-retry")) { const f = retryLoad; retryLoad = null; loadNote(""); if (f) f(); return; }
    if (t.closest("#load-reload")) { location.reload(); return; }
    if (t.closest("#theme-btn")) { state.theme = state.theme === "light" ? "dark" : "light"; applyTheme(); save(); return; }
    // 찾기: 「찾기」 버튼과 예시 검색어
    if (t.closest("#sq-go")) { const v = $("sq").value; if (v.trim()) runSearch(v); else $("sq").focus(); return; }
    const ex = t.closest("[data-ex]");
    if (ex) { runSearch(ex.dataset.ex); return; }
    const term = t.closest(".term[data-term]");
    if (term) { withParts(["words"], () => showTerm(term.dataset.term, term)); return; }
    if (!$("pop").hidden && !t.closest("#pop")) closeTerm();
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
    // 사냥터 도감 · 퀘스트 도감 · 계산기의 칩과 버튼(화면은 그대로 두고 목록만 다시 그려요)
    const hb = t.closest("[data-hunt-band]");
    if (hb) { state.huntBand = hb.dataset.huntBand; renderHunt(); setHash(currentRoute()); return; }
    const hc = t.closest("[data-hunt-cls]");
    if (hc) { state.huntCls = hc.dataset.huntCls; renderHunt(); return; }
    const hp = t.closest("[data-hunt-party]");
    if (hp) { state.huntParty = hp.dataset.huntParty; renderHunt(); return; }
    if (t.closest("#hunt-mine")) { state.huntMine = !state.huntMine; renderHunt(); return; }
    if (t.closest("#hunt-reset")) {
      state.huntBand = "all"; state.huntCls = "all"; state.huntParty = "all"; state.huntMine = false; state.huntQ = ""; $("hunt-q").value = "";
      renderHunt(); setHash(currentRoute()); return;
    }
    const qk = t.closest("[data-quest-kind]");
    if (qk) { state.questKind = qk.dataset.questKind; renderQuest(); setHash(currentRoute()); return; }
    if (t.closest("#quest-mine")) { state.questMine = !state.questMine; renderQuest(); return; }
    if (t.closest("#quest-reset")) {
      state.questKind = "all"; state.questMine = false; state.questQ = ""; $("quest-q").value = "";
      renderQuest(); setHash(currentRoute()); return;
    }
    const cc = t.closest("[data-calc-cls]");
    if (cc) { state.calcCls = cc.dataset.calcCls; renderCalc(); return; }
    const cs = t.closest("[data-calc-stage]");
    if (cs) { state.calcStage = Number(cs.dataset.calcStage); renderCalc(); return; }
    if (t.closest("#calc-fill")) { calcFill(); renderCalc(); return; }
    if (t.closest("#calc-save")) {
      state.cls = state.calcCls; state.stage = state.calcStage; state.hp = state.calcHp; state.mp = state.calcMp;
      state.picked = true; state.others.clear(); save(); renderNav(); renderCalc(); return;
    }
    const huntGo = t.closest("[data-hunt-go]");
    if (huntGo) { e.preventDefault(); go("h-" + huntGo.dataset.huntGo, { from: here() }); return; }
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
  // 도감 줄·주제 카드는 펼칠 때 내용을 그려요.
  function cardToggle(e) {
    const d = e.target;
    if (!d.matches || !d.matches("details[data-k]")) return;
    const key = d.dataset.k;
    if (d.open) {
      state.kbOpen.add(key);
      const body = d.querySelector(".kc-b");
      if (!body.innerHTML.trim()) body.innerHTML = kbBody(KB_BY[key]);
    } else state.kbOpen.delete(key);
  }
  $("b-kb").addEventListener("toggle", cardToggle, true);
  $("quest-list").addEventListener("toggle", cardToggle, true);
  $("hunt-list").addEventListener("toggle", (e) => {
    const d = e.target;
    if (!d.matches || !d.matches("details[data-h]")) return;
    const key = d.dataset.h;
    if (d.open) {
      state.huntOpen.add(key);
      const body = d.querySelector(".dx-b");
      if (!body.innerHTML.trim()) body.innerHTML = groundBody(GROUND_BY[key]);
    } else state.huntOpen.delete(key);
  }, true);
  $("b-me").addEventListener("toggle", (e) => { if (e.target.id === "me-edit") state.meEdit = e.target.open; }, true);
  // 레벨·체력·마력 칸(처음 화면 · 내 캐릭터 · 위쪽 패널). 치는 칸의 값은 건드리지 않고, 읽을 수 있는 값일 때만 저장해요.
  // 「15만」처럼 한글을 조합하는 중에도 칸을 다시 쓰거나 포커스를 옮기지 않아요(조합 중이던 글자가 한 번 더 들어가지 않게).
  document.addEventListener("input", (e) => {
    const el = e.target;
    if (!el.matches || !el.matches("input[data-stat]")) return;
    const k = el.dataset.stat;
    let n = parseNum(el.value);
    if (n === undefined) return;
    if (k === "lv" && n != null) n = Math.max(1, Math.min(99, n));
    if (state[k] === n) return;
    state[k] = n;
    state.picked = true;
    save();
    renderNav();
    renderMeCards();
  });
  for (const [id, key] of [["calc-hp", "calcHp"], ["calc-mp", "calcMp"], ["calc-rate", "calcRate"]]) {
    $(id).addEventListener("input", (e) => {
      const t = String(e.target.value).replace(/[,\s]/g, "");
      const n = key === "calcRate" ? (t === "" ? null : /^\d+(\.\d+)?$/.test(t) ? Number(t) : undefined) : parseNum(e.target.value);
      if (n === undefined || state[key] === n) return;
      state[key] = n;
      renderCalc();
    });
  }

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
      // 검색 칸은 찾기 화면에 있어요. 다른 화면에서는 찾기로 먼저 가요.
      if (state.view !== "home" && state.view !== "search") go("home");
      $("sq").focus();
      $("sq").select();
      return;
    }
    if (e.key === "Escape" && !$("pop").hidden) closeTerm(true);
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
  // 검색 칸에 들어가면 검색할 자료를 모두 미리 받기 시작해요.
  $("sq").addEventListener("focus", () => prefetch(NEED.search));
  // 내 직업으로 거르기
  $("job-sel").addEventListener("change", (e) => {
    const v = e.target.value;
    if (C.includes(v)) { state.cls = v; state.picked = true; } else state.picked = false;
    state.others.clear();
    save();
    rerenderKeep();
  });
  $("guide-tabs").addEventListener("keydown", (e) => {
    const fwd = e.key === "ArrowRight", bk = e.key === "ArrowLeft";
    if (!fwd && !bk) return;
    e.preventDefault();
    const i = GTABS.findIndex(([r]) => r === guideTab());
    const next = GTABS[(i + (fwd ? 1 : GTABS.length - 1)) % GTABS.length][0];
    if (next === "diff") { go(next); const b = $("gt-diff"); if (b) b.focus(); return; }
    const to = next === "intro" ? "intro-" + state.introStep : next;
    go(to);
    withParts(needOf(to), () => { const b = $("gt-" + next.replace("lib-", "")); if (b) b.focus(); });
  });

  searchBox("hunt-q", () => state.huntQ, (v) => { state.huntQ = v; renderHunt(); });
  searchBox("quest-q", () => state.questQ, (v) => { state.questQ = v; renderQuest(); });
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
    if (!document.hidden && freshen() && state.view === "me") rerenderKeep();
  });

  /* ---------- Start ---------- */
  // 자료 기준 날짜: 패치 기록의 가장 최근 날짜(MM-DD). 영상 수는 영상 목록에서.
  {
    const [mm, dd] = CONTENT.news[0][0].split("-");
    const n = CONTENT.home.counts;
    $("status").innerHTML = `<span>자료 <b>${mm}.${dd}</b> 기준</span><span>사냥터 <b>${n.hunt}</b></span><span>퀘스트 <b>${n.quest}</b></span><span>질문 <b>${n.faq}</b></span><span>공략 글 <b>${n.guides}</b></span><span>공식 영상 <b>${n.videos}</b></span>`;
    $("asof-foot").textContent = `${Number(mm)}월 ${Number(dd)}일 패치`;
    $("asof-videos").textContent = String(DATA.length);
  }
  load();
  applyTheme();
  loadChecks();
  const start = decodeURIComponent(location.hash.slice(1));
  if (!(start && go(start))) go("home");
  // 화면이 바뀔 때마다(줄을 펼치거나 자료를 더 받아 그릴 때도) 새로 그려진 출처 칩을 접어요.
  {
    let foldQueued = false;
    new MutationObserver(() => {
      if (foldQueued) return;
      foldQueued = true;
      requestAnimationFrame(() => { foldQueued = false; foldSources($("views")); });
    }).observe($("views"), { childList: true, subtree: true });
  }
  // 첫 화면이 검색이라, 화면이 한가해지면 답 카드에 쓰는 묶음(퀘스트 도감·질문)을 미리 받아 둬요.
  // 나머지(사냥터·입문·용어·공략·영상·패치)는 검색 칸에 들어갈 때 받아요. 데이터 절약 모드면 미리 받지 않아요.
  if (LAZY && !(navigator.connection && navigator.connection.saveData)) {
    const idle = window.requestIdleCallback ? (f) => requestIdleCallback(f, { timeout: 4000 }) : (f) => setTimeout(f, 1500);
    idle(() => prefetch(["kb", "faq"]));
  }
