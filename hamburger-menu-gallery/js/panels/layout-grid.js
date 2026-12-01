import { layoutPanel, menuLink } from "./shared.js?v=20261201a";

const titles = ["制作実績", "写真集", "会社概要", "お問い合わせ"];
const grid = "&nav .tiles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }";
const tile = "&nav .tiles a { display: block; border-radius: 8px; padding: 8px; background: #eef2ff; font-weight: 700; }";
const photo = "&nav .photo { display: block; min-height: 32px; border-radius: 5px; background: linear-gradient(155deg, #6366f1, #c4b5fd 55%, #fce7f3); }";
const gridPanel = (key, ja, en, content, styles) =>
  layoutPanel("hbl-grid-" + key, "gridmenu", ja, en, content, [grid, tile, ...styles]);

const tiles = (items) => `<div class="tiles">${items.map((item) => menuLink(item)).join("")}</div>`;
const image = '<span class="photo" aria-hidden="true"></span>';

export const GRID_LAYOUTS = [
  gridPanel("tiles", "2列のリンク格子", "Two-column link grid", tiles(titles), [
    "&nav .tiles a { min-height: 48px; display: grid; place-items: center; text-align: center; border: 1px solid #6366f1; }",
    "&nav .tiles a:nth-child(3n + 1) { background: #fce7f3; border-color: #ec4899; }",
  ]),
  gridPanel("photos", "写真風のカード格子", "Photo-style card grid", tiles(titles.map((title) => image + title)), [
    photo,
    "&nav .photo { margin-bottom: 4px; }",
    "&nav a:nth-child(even) .photo { background: linear-gradient(20deg, #ec4899, #fbcfe8 55%, #fef3c7); }",
  ]),
  gridPanel("icons", "アイコン＋文字の格子", "Icon and text grid",
    tiles(titles.map((title, i) => `<span aria-hidden="true">${["▣", "◈", "◎", "✉"][i]}</span>${title}`)), [
    "&nav .tiles a { display: grid; place-items: center; text-align: center; }",
    "&nav .tiles span { font-size: 24px; line-height: 1; color: #4338ca; }",
    "&nav .tiles a:nth-child(even) { background: #fce7f3; }",
  ]),
  gridPanel("split", "左に写真・右にリンク", "Photo and links split",
    `<div class="tiles">${image}<div>${titles.map((title) => menuLink(title)).join("")}</div></div>`, [
    photo,
    "&nav .photo { background: linear-gradient(155deg, #312e81, #6366f1 44%, #ec4899 85%, #fbcfe8); }",
    "&nav .tiles a + a { margin-top: 4px; }",
  ]),
  gridPanel("featured", "おすすめを大きく表示", "Featured card and links",
    `<div class="tiles"><a class="featured" href="#"><small>おすすめ</small> 新作コレクション</a>${titles.slice(0, 2).map((title) => menuLink(title)).join("")}</div>`, [
    "&nav .tiles .featured { grid-column: 1 / -1; padding: 12px; min-height: 52px; background: linear-gradient(120deg, #312e81, #6366f1 65%, #ec4899); color: white; font-size: 20px; }",
    "&nav .featured small { display: block; }",
  ]),
];
