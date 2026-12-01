import { layoutPanel, menuLink } from "./shared.js?v=20261201a";

const works = menuLink("制作実績") + menuLink("写真集");
const about = menuLink("会社概要") + menuLink("採用情報");
const row = "&nav :is(summary, label, a) { padding: 6px 8px; }";
const children = "&nav section a, &nav details a { display: block; border-left: 2px solid #6366f1; margin-left: 8px; }";
const subPanel = (key, ja, en, content, styles) =>
  layoutPanel("hbl-sub-" + key, "submenu", ja, en, content, [row, children, ...styles], { motion: "translateX(100%)" });

function radio(key, value, label, checked = false) {
  return `<input type="radio" name="hbl-sub-${key}" id="hbl-${key}-${value}" aria-label="${label}"${checked ? " checked" : ""}>`;
}

function choice(key, value, label) {
  return `<label for="hbl-${key}-${value}">${label}</label>`;
}

const radioStyle = "&nav input { position: absolute; width: 1px; height: 1px; clip-path: inset(50%); }";
const labelStyle = "&nav label { display: inline-block; cursor: pointer; background: #eef2ff; border-radius: 6px; font-weight: 700; }";

export const SUB_LAYOUTS = [
  subPanel("accordion", "＋／−のアコーディオン", "Plus/minus accordion",
    `<details><summary>制作サービス</summary>${works}</details><details><summary>会社情報</summary>${about}</details>`, [
      "&nav summary { display: flex; justify-content: space-between; cursor: pointer; border-bottom: 1px solid #c7d2fe; font-weight: 700; }",
      "&nav summary::-webkit-details-marker { display: none; }",
      "&nav summary::after { content: '+'; color: #4338ca; }",
      "&nav details[open] summary::after { content: '−'; }",
      "&nav details + details { margin-top: 8px; }",
    ]),
  subPanel("drill", "戻るボタンつきドリルダウン", "Drilldown with back control",
    radio("drill", "root", "戻る", true) + radio("drill", "next", "制作サービス") +
      `<div class="root">${choice("drill", "next", "制作サービス →")}${menuLink("会社概要")}</div>
      <section class="next">${choice("drill", "root", "← 戻る")}${works}</section>`, [
      radioStyle, labelStyle,
      "&nav .root a { display: block; }",
      "&nav #hbl-drill-root:checked ~ .next, &nav #hbl-drill-next:checked ~ .root { display: none; }",
      "&nav #hbl-drill-root:focus-visible ~ .root label, &nav #hbl-drill-next:focus-visible ~ .next label { outline: 2px solid #6366f1; }",
    ]),
  subPanel("tabs", "ラジオで切り替えるタブ", "Radio-driven tabs",
    radio("tabs", "works", "制作サービス", true) + radio("tabs", "about", "会社情報") +
      choice("tabs", "works", "制作サービス") + choice("tabs", "about", "会社情報") +
      `<section class="works">${works}</section><section class="about">${about}</section>`, [
      radioStyle, labelStyle,
      "&nav label { margin: 0 6px 8px 0; }",
      '&nav #hbl-tabs-works:checked ~ label[for="hbl-tabs-works"], &nav #hbl-tabs-about:checked ~ label[for="hbl-tabs-about"] { box-shadow: inset 0 -3px #6366f1; }',
      '&nav #hbl-tabs-works:focus-visible ~ label[for="hbl-tabs-works"], &nav #hbl-tabs-about:focus-visible ~ label[for="hbl-tabs-about"] { outline: 2px solid #6366f1; }',
      "&nav #hbl-tabs-works:checked ~ .about, &nav #hbl-tabs-about:checked ~ .works { display: none; }",
    ]),
  subPanel("expanded", "2階層を見せる一覧", "Always-expanded hierarchy",
    `<div class="columns"><section><strong>制作サービス</strong>${works}</section><section><strong>会社情報</strong>${about}</section></div>`, [
      "&nav .columns { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }",
      "&nav section { padding: 8px; background: #eef2ff; border-top: 3px solid #6366f1; }",
      "&nav section + section { border-color: #ec4899; }",
      "&nav section a { margin-left: 0; }",
    ]),
  subPanel("breadcrumbs", "パンくずつきの下層メニュー", "Submenu with breadcrumbs",
    `<div class="crumb">${menuLink("Home")} / <strong aria-current="page">制作サービス</strong></div><section>${works}</section>`, [
      "&nav .crumb { padding: 8px 0; margin-bottom: 8px; background: #eef2ff; border-bottom: 2px solid #6366f1; }",
      "&nav .crumb a { text-decoration: underline; }",
    ]),
];
