import { layoutPanel, menuLink } from "./shared.js?v=20261201a";

const links = ["Home", "About", "Works"].map((title) => menuLink(title)).join("");
const ctaPanel = (key, ja, en, extra, styles = []) =>
  layoutPanel("hbl-cta-" + key, "cta", ja, en, `<div class="links">${links}</div>${extra}`, [
    "&nav { display: flex; flex-direction: column; gap: 12px; background: #f8fafc; }",
    "&nav .links { display: grid; gap: 4px; font-weight: 700; }",
    "&nav .actions { display: flex; flex-wrap: wrap; gap: 6px; margin-top: auto; }",
    "&nav .actions a { flex: 1 1 auto; padding: 8px; border: 2px solid #6366f1; border-radius: 8px; background: #4338ca; color: white; text-align: center; font-weight: 700; }",
    "&nav .actions a + a { background: #fff; border-color: #ec4899; color: #1e293b; }",
    ...styles,
  ]);

const actions = (...items) => `<div class="actions">${items.join("")}</div>`;

export const CTA_LAYOUTS = [
  ctaPanel("sticky", "下に固定のお問い合わせ", "Sticky contact button",
    actions(menuLink("お問い合わせ", "/contact")), [
      "&nav .actions { position: sticky; bottom: 0; background: #f8fafc; }",
    ]),
  ctaPanel("phone-line", "電話とLINEの2ボタン", "Phone and LINE buttons",
    actions(menuLink("電話する", "tel:+81300000000"), menuLink("LINEで相談"))),
  ctaPanel("hours", "営業時間と住所", "Hours and address",
    '<address><strong>営業時間</strong> 10:00–18:00<br>東京都渋谷区</address>', [
      "&nav address { margin-top: auto; padding: 10px; border-left: 3px solid #6366f1; border-radius: 4px; background: #eef2ff; font-style: normal; }",
    ]),
  ctaPanel("booking", "予約ボタン＋地図リンク", "Booking button and map link",
    actions(menuLink("予約する", "/reserve"), menuLink("地図を見る", "/access")), [
      "&nav .actions a + a { text-decoration: underline; background: transparent; border-color: transparent; }",
    ]),
  ctaPanel("inquiry", "資料請求と相談の2ボタン", "Brochure and consultation buttons",
    actions(menuLink("資料請求", "/brochure"), menuLink("相談する", "/contact")), [
      "&nav .actions { padding-top: 8px; border-top: 1px solid #c7d2fe; }",
      "&nav .actions a { border-radius: 30px; }",
    ]),
];
