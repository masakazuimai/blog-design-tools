import { layoutPanel, menuLink } from "./shared.js?v=20261201a";

const links = ["Home", "About", "Works"].map((title) => menuLink(title)).join("");
const rows = "&nav a { display: block; padding: 5px 0; border-bottom: 1px solid #c7d2fe; font-weight: 700; }";
const bottom = { motion: "translateY(100%)", frame: "top: auto; max-height: calc(100% - 58px); padding-top: 12px; border-radius: 18px 18px 0 0; box-shadow: 0 -8px 30px #1e293b33;" };

export const SHEET_LAYOUTS = [
  layoutPanel("hbl-sheet-handle", "sheet", "つまみ線つきシート", "Bottom sheet with a handle", links, [
    rows,
    "&nav::before { content: ''; display: block; width: 36px; height: 4px; margin: 0 auto 6px; border-radius: 4px; background: #6366f1; }",
  ], bottom),
  layoutPanel("hbl-sheet-more", "sheet", "固定タブ＋その他", "Bottom tabs and more",
    menuLink("会社概要") + menuLink("お問い合わせ"), [
      rows,
      "&nav { bottom: 48px; max-height: calc(100% - 48px); }",
      "&btn { top: auto; right: 0; bottom: 0; width: 33.333%; height: 48px; font: 700 16px/1.2 system-ui, sans-serif; color: #1e293b; }",
      '&btn[aria-expanded="true"] { color: #4338ca; text-decoration: underline; }',
      ".hbl-sheet-more .tabbar { position: fixed; inset: auto 0 0; z-index: 29; box-sizing: border-box; height: 48px; display: grid; grid-template-columns: repeat(3, 1fr); background: #fff; border-top: 2px solid #6366f1; }",
      ".hbl-sheet-more .tabbar a { display: grid; place-items: center; color: #1e293b; font: 700 16px/1.2 system-ui, sans-serif; text-decoration: none; }",
    ], {
    ...bottom,
    button: "その他",
    after: '<div class="tabbar"><a href="#">Home</a><a href="#">Works</a></div>',
  }),
  layoutPanel("hbl-sheet-theme", "sheet", "ダーク・ライト切り替え", "Dark and light toggle",
    `<label><input type="checkbox" role="switch"> ダークモード</label><div>${links}</div>`, [
      rows,
      "&nav label { display: inline-flex; align-items: center; padding: 5px 8px; border: 1px solid #6366f1; border-radius: 8px; cursor: pointer; }",
      "&nav:has(input:checked) { background: #1e293b; color: white; color-scheme: dark; }",
      "&nav input { accent-color: #6366f1; }",
    ], bottom),
  layoutPanel("hbl-sheet-notice", "sheet", "上に1行のお知らせ", "Top announcement strip",
    `<p>新作コレクション公開中</p>${links}`, [
      rows,
      "&nav p { margin: 0 0 8px; padding: 5px 8px; border-left: 4px solid #ec4899; background: #fce7f3; font-weight: 700; }",
    ], { motion: "translateY(-12px)" }),
];
