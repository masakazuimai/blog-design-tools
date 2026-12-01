import { layoutPanel, menuLink } from "./shared.js?v=20261201a";

const links = ["Home", "About", "Works"];
const largeLinks = "&nav > a { display: block; width: fit-content; font-size: clamp(24px, 7vw, 38px); line-height: 1.15; font-weight: 800; margin-bottom: 8px; }";
const textPanel = (key, ja, en, content, styles) =>
  layoutPanel("hbl-bigtext-" + key, "bigtext", ja, en, content, [largeLinks, ...styles]);

export const TEXT_LAYOUTS = [
  textPanel("sns", "大きな文字＋SNSボタン", "Big links + social buttons",
    links.map((text) => menuLink(text)).join("") +
      '<div class="social"><a href="#" aria-label="Instagram">IG</a><a href="#" aria-label="X">X</a></div>', [
      "&nav { background: #eef2ff; }",
      "&nav .social { display: flex; gap: 8px; margin-top: 14px; }",
      "&nav .social a { display: grid; place-items: center; width: 38px; height: 38px; border-radius: 50%; background: #6366f1; color: #fff; font-weight: 700; }",
      "&nav .social a + a { background: #ec4899; color: #1e293b; }",
    ]),
  textPanel("numbers", "番号つきの大きな文字", "Numbered big links",
    links.map((text, i) => menuLink(`<span>0${i + 1}</span> ${text}`)).join(""), [
      "&nav > a { width: auto; border-bottom: 1px solid #c7d2fe; padding-bottom: 5px; }",
      "&nav > a span { color: #4338ca; border-bottom: 2px solid #6366f1; font: 700 16px/1.4 monospace; margin-right: 8px; }",
    ]),
  textPanel("bilingual", "英字見出し＋日本語の副題", "English headings + subtitles",
    [["About", "私たちについて"], ["Works", "制作実績"], ["Contact", "お問い合わせ"]]
      .map(([title, subtitle]) => menuLink(`${title}<small>${subtitle}</small>`)).join(""), [
      "&nav { background: linear-gradient(140deg, #fff, #fce7f3); }",
      "&nav > a { font-family: Georgia, serif; }",
      "&nav small { display: block; color: #475569; font-family: system-ui, sans-serif; }",
    ]),
  textPanel("underline", "ホバーで伸びる下線", "Growing hover underline",
    links.map((text) => menuLink(text)).join(""), [
      "&nav > a { position: relative; padding-bottom: 5px; }",
      "&nav > a::after { content: ''; position: absolute; inset: auto 0 0; height: 3px; background: linear-gradient(90deg, #6366f1, #ec4899); transform: scaleX(0); transform-origin: left; transition: transform .24s; }",
      "&nav > a:is(:hover, :focus-visible) { text-decoration: none; }",
      "&nav > a:is(:hover, :focus-visible)::after { transform: scaleX(1); }",
    ]),
  textPanel("description", "項目名＋1行の説明", "Links with descriptions",
    [["制作実績", "最近のプロジェクトを見る"], ["お知らせ", "最新情報を読む"], ["お問い合わせ", "ご相談はこちら"]]
      .map(([title, description]) => menuLink(`${title}<small>${description}</small>`)).join(""), [
      "&nav > a { box-sizing: border-box; width: 100%; padding: 6px 10px; border-left: 4px solid #6366f1; background: #f8fafc; font-size: 22px; }",
      "&nav > a:nth-child(even) { border-color: #ec4899; }",
      "&nav small { display: block; font-weight: 400; }",
    ]),
  textPanel("center", "中央寄せの大きな文字", "Centered big links",
    `<div>${links.map((text) => menuLink(text)).join("")}</div>`, [
      "&nav { display: grid; place-items: safe center; text-align: center; background: #eef2ff; }",
      "&nav div { border-block: 2px solid #6366f1; padding: 6px 20px; }",
      "&nav div a { display: block; font-size: 32px; font-weight: 800; }",
    ]),
];
