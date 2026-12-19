import { lang, isZh, T } from "./i18n.js?v=20261219b";

const GF_PATH = "gh/google/fonts@main/";
const HOSTS = isZh
  ? ["https://cdn.jsdelivr.net/", "https://fastly.jsdelivr.net/", "https://gcore.jsdelivr.net/"]
  : ["https://cdn.jsdelivr.net/"];
const OT_URLS = [
  "https://cdnjs.cloudflare.com/ajax/libs/opentype.js/1.3.4/opentype.min.js",
  "https://cdn.jsdelivr.net/npm/opentype.js@1.3.4/dist/opentype.min.js"
];
const STALL_MS = 20000;

const ALL_FONTS = [
  { id: "yomogi",    only: ["ja", "en"], name: { ja: "Yomogi（ゆる手書き・日本語）", en: "Yomogi (casual, Japanese)" },     file: "ofl/yomogi/Yomogi-Regular.ttf" },
  { id: "kurenaido", only: ["ja", "en"], name: { ja: "Zen Kurenaido（ペン字風・日本語）", en: "Zen Kurenaido (pen style, Japanese)" }, file: "ofl/zenkurenaido/ZenKurenaido-Regular.ttf" },
  { id: "yusei",     only: ["ja", "en"], name: { ja: "Yusei Magic（マジック風・日本語）", en: "Yusei Magic (marker, Japanese)" }, file: "ofl/yuseimagic/YuseiMagic-Regular.ttf" },
  { id: "hachimaru", only: ["ja", "en"], name: { ja: "Hachi Maru Pop（丸文字・日本語）", en: "Hachi Maru Pop (round, Japanese)" },  file: "ofl/hachimarupop/HachiMaruPop-Regular.ttf" },
  { id: "klee",      only: ["ja", "en"], name: { ja: "Klee One（硬筆・楷書・日本語）", en: "Klee One (upright, Japanese)" },    file: "ofl/kleeone/KleeOne-Regular.ttf" },
  { id: "mashanzheng",  only: ["zh-Hans"], name: { "zh-Hans": "马善政（毛笔楷书）" },   file: "ofl/mashanzheng/MaShanZheng-Regular.ttf", mb: 5.9 },
  { id: "zhimangxing",  only: ["zh-Hans"], name: { "zh-Hans": "志莽行书（毛笔行书）" }, file: "ofl/zhimangxing/ZhiMangXing-Regular.ttf", mb: 4.1 },
  { id: "longcang",     only: ["zh-Hans"], name: { "zh-Hans": "龙藏体（行草）" },       file: "ofl/longcang/LongCang-Regular.ttf", mb: 5.2 },
  { id: "liujian",      only: ["zh-Hans"], name: { "zh-Hans": "流江毛草（毛笔草书）" }, file: "ofl/liujianmaocao/LiuJianMaoCao-Regular.ttf", mb: 5.0 },
  { id: "iansui",       only: ["zh-Hant"], name: { "zh-Hant": "芫荽 Iansui（硬筆楷書）" }, file: "ofl/iansui/Iansui-Regular.ttf", mb: 9.4 },
  { id: "wenkai",       only: ["zh-Hant"], name: { "zh-Hant": "霞鶩文楷 TC（楷書）" },    file: "ofl/lxgwwenkaitc/LXGWWenKaiTC-Regular.ttf", mb: 13.1 },
  { id: "caveat",    name: { ja: "Caveat（英字）", en: "Caveat (Latin)", "zh-Hans": "Caveat（英文）", "zh-Hant": "Caveat（英文）" },                    file: "ofl/caveat/Caveat%5Bwght%5D.ttf" },
  { id: "indie",     name: { ja: "Indie Flower（英字）", en: "Indie Flower (Latin)", "zh-Hans": "Indie Flower（英文）", "zh-Hant": "Indie Flower（英文）" },              file: "ofl/indieflower/IndieFlower-Regular.ttf" },
  { id: "patrick",   name: { ja: "Patrick Hand（英字）", en: "Patrick Hand (Latin)", "zh-Hans": "Patrick Hand（英文）", "zh-Hant": "Patrick Hand（英文）" },              file: "ofl/patrickhand/PatrickHand-Regular.ttf" },
  { id: "architect", name: { ja: "Architects Daughter（英字）", en: "Architects Daughter (Latin)", "zh-Hans": "Architects Daughter（英文）", "zh-Hant": "Architects Daughter（英文）" },       file: "ofl/architectsdaughter/ArchitectsDaughter-Regular.ttf" },
  { id: "kalam",     name: { ja: "Kalam（英字）", en: "Kalam (Latin)", "zh-Hans": "Kalam（英文）", "zh-Hant": "Kalam（英文）" },                     file: "ofl/kalam/Kalam-Regular.ttf" }
];

export const FONTS = ALL_FONTS.filter(function (f) { return !f.only || f.only.indexOf(lang) >= 0; });

const cache = {};

export function findFont(id) {
  return FONTS.filter(function (f) { return f.id === id; })[0] || FONTS[0];
}

function loadScript(url) {
  return new Promise(function (resolve, reject) {
    const el = document.createElement("script");
    el.src = url;
    el.onload = resolve;
    el.onerror = function () { reject(new Error("script")); };
    document.head.appendChild(el);
  });
}

async function ensureOpentype() {
  if (window.opentype) return;
  if (isZh) {
    for (let i = 1; i < OT_URLS.length && !window.opentype; i++) {
      try { await loadScript(OT_URLS[i]); } catch (e) {}
    }
  }
  if (!window.opentype) throw new Error(T.noOpentype || "opentype.js");
}

async function fetchBuffer(url, onProgress) {
  const ctl = new AbortController();
  const watch = !!onProgress;
  let timer = watch ? setTimeout(function () { ctl.abort(); }, STALL_MS) : 0;
  const bump = function () { if (!watch) return; clearTimeout(timer); timer = setTimeout(function () { ctl.abort(); }, STALL_MS); };
  try {
    const res = await fetch(url, { signal: ctl.signal });
    if (!res.ok) throw new Error("HTTP " + res.status);
    bump();
    if (!onProgress || !res.body || !res.body.getReader) return await res.arrayBuffer();
    const total = +res.headers.get("content-length") || 0;
    const reader = res.body.getReader();
    const chunks = [];
    let got = 0;
    for (;;) {
      const r = await reader.read();
      if (r.done) break;
      chunks.push(r.value);
      got += r.value.length;
      bump();
      onProgress(got, total);
    }
    const out = new Uint8Array(got);
    let pos = 0;
    chunks.forEach(function (c) { out.set(c, pos); pos += c.length; });
    return out.buffer;
  } catch (e) {
    if (e.name === "AbortError") throw new Error(T.stalled || "timeout");
    throw e;
  } finally {
    clearTimeout(timer);
  }
}

export async function loadFont(id, onProgress) {
  if (cache[id]) return cache[id];
  const meta = findFont(id);
  await ensureOpentype();
  let lastErr = null;
  for (let i = 0; i < HOSTS.length; i++) {
    try {
      const buf = await fetchBuffer(HOSTS[i] + GF_PATH + meta.file, onProgress);
      cache[id] = window.opentype.parse(buf);
      return cache[id];
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr || new Error("load");
}

export function missingChars(font, text) {
  const seen = {};
  const out = [];
  Array.from(text).forEach(function (ch) {
    if (seen[ch] || /\s/.test(ch)) return;
    seen[ch] = true;
    if (font.charToGlyph(ch).index === 0) out.push(ch);
  });
  return out;
}
