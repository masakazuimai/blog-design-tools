
export const PAPERS = [
  { id: "none",   label: { ja: "なし（透過）", en: "None (transparent)", "zh-Hans": "无（透明）", "zh-Hant": "無（透明）" }, fill: null,      rule: "none" },
  { id: "plain",  label: { ja: "無地", en: "Plain", "zh-Hans": "空白纸", "zh-Hant": "空白紙" },         fill: "#fffdf7", rule: "none" },
  { id: "rule",   label: { ja: "罫線", en: "Ruled", "zh-Hans": "横线纸", "zh-Hant": "橫線紙" },         fill: "#fffdf7", rule: "line", lineColor: "#7ea2c9" },
  { id: "grid",   label: { ja: "方眼", en: "Graph", "zh-Hans": "方格纸", "zh-Hant": "格線紙" },         fill: "#fffdf7", rule: "grid", lineColor: "#9dc0d8" },
  { id: "genko",  label: { ja: "原稿用紙", en: "Manuscript grid", "zh-Hans": "稿纸（一字一格）", "zh-Hant": "稿紙（一字一格）" },     fill: "#fffcf2", rule: "cells", lineColor: "#c2604a", mono: true },
  { id: "report", label: { ja: "レポート用紙", en: "Report pad", "zh-Hans": "笔记本纸", "zh-Hant": "筆記本紙" }, fill: "#fffefb", rule: "line", lineColor: "#8fb6d6", margin: "#d98080" },
  { id: "sticky", label: { ja: "付箋", en: "Sticky note", "zh-Hans": "便利贴", "zh-Hant": "便利貼" },         fill: "#fff3a8", rule: "none", corner: true }
];

export const PENS = [
  { id: "ballpoint", label: { ja: "ボールペン", en: "Ballpoint", "zh-Hans": "圆珠笔", "zh-Hant": "原子筆" }, w: 0,   wVar: 0,   aVar: 0,    blur: 0,   rough: 0 },
  { id: "fountain",  label: { ja: "万年筆", en: "Fountain pen", "zh-Hans": "钢笔", "zh-Hant": "鋼筆" },     w: 0.7, wVar: 0.9, aVar: 0.18, blur: 0,   rough: 0 },
  { id: "sign",      label: { ja: "サインペン", en: "Felt-tip", "zh-Hans": "签字笔", "zh-Hant": "簽字筆" }, w: 2.2, wVar: 0.4, aVar: 0.05, blur: 0,   rough: 0 },
  { id: "marker",    label: { ja: "マーカー", en: "Marker", "zh-Hans": "马克笔", "zh-Hant": "麥克筆" },   w: 4.5, wVar: 0.7, aVar: 0.10, blur: 1.4, rough: 0 },
  { id: "pencil",    label: { ja: "鉛筆", en: "Pencil", "zh-Hans": "铅笔", "zh-Hant": "鉛筆" },       w: 0.6, wVar: 0.5, aVar: 0.18, blur: 0.3, rough: 0.18 }
];

export function findPaper(id) { return PAPERS.filter(function (p) { return p.id === id; })[0] || PAPERS[0]; }
export function findPen(id) { return PENS.filter(function (p) { return p.id === id; })[0] || PENS[0]; }
