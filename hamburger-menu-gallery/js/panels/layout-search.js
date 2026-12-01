import { layoutPanel, menuLink } from "./shared.js?v=20261201a";

const links = ["Home", "About", "Works"].map((title) => menuLink(title)).join("");
const searchPanel = (key, ja, en, content, styles) =>
  layoutPanel("hbl-search-" + key, "search", ja, en, `${content}<div class="links">${links}</div>`, [
    "&nav .links { display: grid; gap: 5px; margin-top: 12px; font-weight: 700; }",
    "&nav .links a { border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; }",
    ...styles,
  ]);

export const SEARCH_LAYOUTS = [
  searchPanel("field", "上に検索窓", "Search field at the top",
    '<form role="search" action="/search"><input type="search" name="q" aria-label="サイト内検索" placeholder="キーワード"><button type="submit">検索</button></form>', [
      "&nav form { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 5px; }",
      "&nav input { box-sizing: border-box; width: 100%; padding: 7px; border: 1px solid #6366f1; border-radius: 8px; }",
      "&nav button { padding: 7px; border: 0; border-radius: 8px; background: #4338ca; color: white; cursor: pointer; }",
    ]),
  searchPanel("account", "ログイン・新規登録", "Log in and sign up",
    `<div class="actions">${menuLink("ログイン", "/login")}${menuLink("新規登録", "/signup")}</div>`, [
      "&nav .actions { display: flex; flex-wrap: wrap; gap: 6px; }",
      "&nav .actions a { flex: 1 1 auto; text-align: center; padding: 8px; border: 2px solid #6366f1; border-radius: 6px; font-weight: 700; }",
      "&nav .actions a + a { background: #4338ca; color: white; }",
    ]),
  searchPanel("shop", "カート・お気に入り", "Cart and favorites",
    '<div class="shop"><a href="/cart">カート <span>2</span></a><a href="/favorites"><span aria-hidden="true">♥</span> お気に入り</a></div>', [
      "&nav .shop { display: flex; flex-wrap: wrap; gap: 6px; }",
      "&nav .shop a { background: #eef2ff; border-radius: 20px; padding: 6px 9px; }",
      "&nav .shop span { color: #4338ca; font-weight: 800; }",
      "&nav .shop a + a { background: #fce7f3; }",
    ]),
  searchPanel("language", "日本語・English切り替え", "Japanese and English switcher",
    '<div class="languages" aria-label="表示言語" role="group"><a href="/" hreflang="ja">日本語</a><a href="/en/" hreflang="en" lang="en">English</a></div>', [
      "&nav .languages { display: flex; flex-wrap: wrap; gap: 5px; }",
      "&nav .languages a { padding: 6px 9px; border: 1px solid #6366f1; border-radius: 18px; font-weight: 700; }",
      "&nav .languages a:hover { background: #eef2ff; }",
    ]),
  searchPanel("profile", "会員の名前とアイコン", "Member name and avatar",
    '<a class="profile" href="/account"><span aria-hidden="true">A</span><strong>青木さん</strong></a>', [
      "&nav .profile { display: flex; gap: 8px; align-items: center; padding: 8px; border-radius: 10px; background: #eef2ff; }",
      "&nav .profile span { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: #4338ca; color: white; font-weight: 700; }",
    ]),
];
