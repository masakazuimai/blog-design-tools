import { A11Y_HIDE_NOTE } from "./shared.js?v=20261216d";

const icons = {
  home: "M3 10 12 3l9 7v11h-6v-7H9v7H3Z",
  info: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 7v.2M10.5 11H12v6M10 17h4",
  bell: "M5 10a7 7 0 0 1 14 0c0 4 2 5 2 7H3c0-2 2-3 2-7ZM10 20a2 2 0 0 0 4 0",
  person: "M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0",
  grid: "M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z",
  bag: "M3 7h18v13H3ZM8 7V4h8v3M3 11l9 3 9-3M12 13v3",
  file: "M5 3h9l5 5v13H5ZM14 3v6h5M9 13h6M9 17h6",
  mail: "M2 5h20v14H2ZM2 6l10 8L22 6",
};

function roundHtml(key, items) {
  const links = items.map(([name, icon]) =>
    `    <a href="#"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[icon]}"/></svg><span>${name}</span></a>`
  );
  return `<div class="${key}"><button type="button" class="${key}__btn" aria-label="メニュー" aria-expanded="false"><span></span><span></span><span></span></button><nav class="${key}__nav">
${links.join("\n")}
  </nav></div>`;
}

function bars(key, color) {
  const btn = "." + key + "__btn";
  const open = btn + '[aria-expanded="true"]';
  return [
    `${btn} span {`,
    "  position: absolute; left: calc(50% - 13px); top: 50%; margin-top: -1.5px;",
    `  width: 26px; height: 3px; border-radius: 2px; background: ${color};`,
    "  transition: transform .3s, opacity .3s;",
    "}",
    `${btn} span:first-child { transform: translateY(-8px); }`,
    `${btn} span:last-child { transform: translateY(8px); }`,
    `${open} span:first-child { transform: rotate(45deg); }`,
    `${open} span:nth-child(2) { opacity: 0; }`,
    `${open} span:last-child { transform: rotate(-45deg); }`,
  ];
}

function positions(key, points, compact = false) {
  return points.map(([x, y], i) =>
    `${compact ? "  " : ""}.${key}__nav a:nth-child(${i + 1}) { --x: ${x}px; --y: ${y}px;${compact ? "" : ` --delay: ${i * 50}ms;`} }`
  );
}

function motion(key, duration, points) {
  const nav = "." + key + "__nav";
  return [
    `${nav} a {`,
    "  text-decoration: none; opacity: 0; transform: translate(0, 0) scale(.3);",
    "  " + A11Y_HIDE_NOTE,
    "  visibility: hidden; transition: transform .3s, opacity .3s, visibility 0s .3s;",
    "}",
    "/* 開くときだけ順に動かし、フォーカスはすぐに受け付ける */",
    ...positions(key, points),
    `.${key}__btn[aria-expanded="true"] ~ ${nav} a {`,
    "  visibility: visible; opacity: 1; transform: translate(var(--x), var(--y)) scale(1);",
    `  transition: transform ${duration} cubic-bezier(.34, 1.3, .64, 1) var(--delay),`,
    `              opacity ${duration} ease var(--delay), visibility 0s;`,
    "}",
    `.${key}__btn:focus-visible, ${nav} a:focus-visible { outline: 3px solid #17104f; outline-offset: 3px; }`,
    "@media (prefers-reduced-motion: reduce) {",
    `  .${key} * { transition: none !important; transition-delay: 0s !important; animation: none !important; }`,
    "}",
  ];
}

export const ROUND_PANELS = [
  {
    key: "hbp-fan",
    mode: "panel",
    cat: "round",
    label: { ja: "右下から扇形に開くメニュー", en: "Bottom-right fan menu" },
    keyboard: { outside: true },
    html: roundHtml("hbp-fan", [["Home", "home"], ["About", "person"], ["Works", "grid"], ["Contact", "mail"]]),
    css: [
      ".hbp-fan__btn {",
      "  position: fixed; z-index: 30; right: calc(16px + env(safe-area-inset-right));",
      "  bottom: calc(16px + env(safe-area-inset-bottom)); width: 56px; height: 56px;",
      "  padding: 0; border: none; border-radius: 50%; background: #1e1b4b; cursor: pointer;",
      "}",
      ...bars("hbp-fan", "#fff"),
      "/* ボタンの中心を扇の要にする */",
      ".hbp-fan__nav {",
      "  position: fixed; z-index: 20; right: calc(44px + env(safe-area-inset-right));",
      "  bottom: calc(44px + env(safe-area-inset-bottom)); width: 0; height: 0;",
      "}",
      ".hbp-fan__nav a {",
      "  position: absolute; top: -36px; left: -36px; width: 72px; height: 72px;",
      "  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;",
      "  border-radius: 50%; background: #6366f1; color: #fff;",
      "  font: 600 16px/1.2 system-ui, sans-serif; letter-spacing: -.04em;",
      "}",
      ".hbp-fan__nav svg { width: 22px; height: 22px; }",
      ...motion("hbp-fan", ".45s", [[-140, 0], [-121, -70], [-70, -121], [0, -140]]),
    ],
  },
  {
    key: "hbp-orbit",
    mode: "panel",
    cat: "round",
    label: { ja: "中央から円形に並ぶメニュー", en: "Circular menu from the center" },
    keyboard: { outside: false },
    lockScroll: true,
    html: roundHtml("hbp-orbit", [
      ["HOME", "home"], ["ABOUT", "info"], ["WORKS", "bag"], ["SERVICE", "grid"],
      ["CREATIVE", "person"], ["NEWS", "bell"], ["BLOG", "file"], ["CONTACT", "mail"],
    ]),
    css: [
      ".hbp-orbit__btn {",
      "  position: fixed; top: 14px; right: 14px; z-index: 30; width: 44px; height: 44px;",
      "  padding: 0; border: none; background: none; cursor: pointer;",
      "  animation: hbp-orbit-fade .35s ease;",
      "}",
      ...bars("hbp-orbit", "#1e293b"),
      '.hbp-orbit__btn[aria-expanded="true"] {',
      "  top: calc(50% - 26px); right: calc(50% - 26px); width: 52px; height: 52px;",
      "  border-radius: 50%; background: #17104f;",
      "  animation: hbp-orbit-pop .45s cubic-bezier(.22, 1, .36, 1);",
      "}",
      '.hbp-orbit__btn[aria-expanded="true"] span { background: #fff; }',
      "@keyframes hbp-orbit-fade { from { opacity: 0; } to { opacity: 1; } }",
      "@keyframes hbp-orbit-pop {",
      "  from { opacity: 0; transform: scale(.5) rotate(-90deg); }",
      "  to { opacity: 1; transform: scale(1) rotate(0); }",
      "}",
      ".hbp-orbit__nav {",
      "  position: fixed; inset: 0; z-index: 20; background: #fff; container-type: size;",
      "  opacity: 0; visibility: hidden; transition: opacity .35s ease .1s, visibility 0s .45s;",
      "}",
      '.hbp-orbit__btn[aria-expanded="true"] ~ .hbp-orbit__nav { opacity: 1; visibility: visible; transition-delay: 0s; }',
      ".hbp-orbit__nav a {",
      "  --r: 136px; --size: 60px; position: absolute; left: 50%; top: 50%; margin: calc(var(--size) / -2);",
      "  width: var(--size); height: var(--size); border-radius: 50%; color: #17104f;",
      "  display: flex; flex-direction: column; align-items: center; gap: 6px;",
      "  font: 600 16px/1.2 system-ui, sans-serif; letter-spacing: .06em; white-space: nowrap;",
      "}",
      ".hbp-orbit__nav svg {",
      "  transition: background-color .2s, color .2s;",
      "  flex: none; box-sizing: content-box; width: 24px; height: 24px; padding: calc(var(--size) / 2 - 12px);",
      "  border-radius: 50%; background: #fff; box-shadow: inset 0 0 0 1px #e5e7eb, 0 4px 14px #17104f18;",
      "}",
      ".hbp-orbit__nav a:is(:hover, :focus) svg { background: #6366f1; color: #fff; }",
      ".hbp-orbit__nav a {",
      "  text-decoration: none; opacity: 0;",
      "  transform: rotate(calc(var(--a) - 40deg)) translateY(0px) rotate(calc(40deg - var(--a))) scale(.6);",
      "  " + A11Y_HIDE_NOTE,
      "  visibility: hidden;",
      "  transition: transform .45s cubic-bezier(.45, 0, .2, 1), opacity .35s ease, visibility 0s .45s;",
      "}",
      "/* 開くときだけ順に動かし、フォーカスはすぐに受け付ける */",
      ...Array.from({ length: 8 }, (_, i) =>
        `.hbp-orbit__nav a:nth-child(${i + 1}) { --a: ${i * 45}deg; --delay: ${i * 25}ms; }`
      ),
      '.hbp-orbit__btn[aria-expanded="true"] ~ .hbp-orbit__nav a {',
      "  visibility: visible; opacity: 1;",
      "  transform: rotate(var(--a)) translateY(calc(-1 * var(--r))) rotate(calc(-1 * var(--a))) scale(1);",
      "  transition: transform .55s cubic-bezier(.22, 1, .36, 1) var(--delay),",
      "              opacity .35s ease var(--delay), visibility 0s;",
      "}",
      ".hbp-orbit__btn:focus-visible, .hbp-orbit__nav a:focus-visible { outline: 3px solid #17104f; outline-offset: 3px; }",
      "@media (prefers-reduced-motion: reduce) {",
      "  .hbp-orbit * { transition: none !important; transition-delay: 0s !important; animation: none !important; }",
      "}",
      "@container (max-width: 359px) {",
      "  .hbp-orbit__nav a { --r: 126px; }",
      "}",
      "/* 高さが足りないときは円を縮め、ラベルは読み上げ用に残す */",
      "@container (max-height: 399px) {",
      "  .hbp-orbit__nav a { --r: 86px; --size: 40px; }",
      "  .hbp-orbit__nav span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }",
      "}",
    ],
  },
];
