import { SHOTS as SIZES, ANGLES, MOVES, LIGHTS } from "../../video-scenario-maker/js/vocab.js?v=20260928b";
import { LANG, t } from "./i18n.js?v=20261219a";

const find = (list, v) => list.find((o) => o.v === v);

export const VOCAB = [
  { key: "shot", list: SIZES },
  { key: "angle", list: ANGLES },
  { key: "move", list: MOVES },
  { key: "light", list: LIGHTS },
].map((x) => ({ ...x, label: t("vocabLabels")[x.key] }));

const ZH = {
  shot: { "": "不指定", ews: "大远景", ws: "远景", fs: "全景", ms: "中景", cu: "近景／特写", ecu: "大特写" },
  angle: { "": "不指定", eye: "平视", high: "俯拍", low: "仰拍", bird: "顶拍", ots: "过肩", pov: "主观视角" },
  move: { "": "不指定", static: "固定", pan: "摇", tilt: "俯仰摇", in: "推", out: "拉", track: "跟", orbit: "环绕", hand: "手持", drone: "航拍" },
  light: { "": "不指定", day: "自然光", golden: "黄昏光", night: "夜晚", neon: "霓虹", studio: "影棚光", back: "逆光" },
};

export const vocabLabel = (key, v) => {
  if (LANG === "zh") return ZH[key]?.[v] ?? "";
  return find(VOCAB.find((x) => x.key === key).list, v)?.[LANG === "en" ? "el" : "ja"] ?? "";
};

export const vocabEn = (key, v) => find(VOCAB.find((x) => x.key === key).list, v)?.en ?? "";
