
export const NAV_LINKS = '<a href="#">Home</a><a href="#">About</a><a href="#">Works</a><a href="#">Contact</a>';

export const A11Y_HIDE_NOTE =
  "/* 閉じている間はタブ順とアクセシビリティツリーから外す（見えなくしただけではタブで到達できてしまう） */";

export function panelHtml(ns, extra) {
  return (
    '<div class="' +
    ns +
    '">' +
    '<button class="' +
    ns +
    '__btn" aria-label="メニュー" aria-expanded="false"><span></span><span></span><span></span></button>' +
    (extra || "") +
    '<nav class="' +
    ns +
    '__nav">' +
    NAV_LINKS +
    "</nav>" +
    "</div>"
  );
}

export function btnCss(ns, openBarColor) {
  return [
    "." + ns + "__btn {",
    "  position: fixed; top: 14px; right: 14px; z-index: 30; width: 44px; height: 44px;",
    "  padding: 0; border: none; background: none; cursor: pointer;",
    "}",
    "." + ns + "__btn span {",
    "  position: absolute; left: 9px; top: 50%; width: 26px; height: 3px; margin-top: -1.5px;",
    "  background: #1e293b; border-radius: 2px;",
    "  transition: transform 0.3s ease, opacity 0.3s ease, background 0.3s ease;",
    "}",
    "." + ns + "__btn span:nth-child(1) { transform: translateY(-8px); }",
    "." + ns + "__btn span:nth-child(3) { transform: translateY(8px); }",
    "." + ns + '__btn[aria-expanded="true"] span { background: ' + openBarColor + "; }",
    "." + ns + '__btn[aria-expanded="true"] span:nth-child(1) { transform: rotate(45deg); }',
    "." + ns + '__btn[aria-expanded="true"] span:nth-child(2) { opacity: 0; }',
    "." + ns + '__btn[aria-expanded="true"] span:nth-child(3) { transform: rotate(-45deg); }',
  ];
}

export function linkCss(ns, color) {
  return [
    "." + ns + "__nav a {",
    "  color: " + color + "; font-size: 1.05rem; font-weight: 700; letter-spacing: 0.02em;",
    "  text-decoration: none; opacity: 0.9; transition: opacity 0.2s ease;",
    "}",
    "." + ns + "__nav a:hover { opacity: 1; }",
  ];
}

export function layoutPanel(key, cat, ja, en, content, styles, { motion = "none", frame = "", button = "", after = "" } = {}) {
  const nav = "." + key + "__nav";
  return {
    key,
    mode: "panel",
    cat,
    label: { ja, en },
    lockScroll: true,
    html: `<div class="${key}"><button type="button" class="${key}__btn" aria-label="${button || "メニュー"}" aria-expanded="false">${button || "<span></span><span></span><span></span>"}</button><nav class="${key}__nav">${content}</nav>${after}</div>`,
    css: [
      ...btnCss(key, "#1e293b"),
      `${nav} {`,
      "  position: fixed; inset: 0; z-index: 29; box-sizing: border-box;",
      "  padding: 58px clamp(14px, 5%, 28px) 18px; overflow-y: auto; overscroll-behavior: contain;",
      "  background: #fff; color: #1e293b; font: 16px/1.4 system-ui, sans-serif;",
      "  opacity: 0; visibility: hidden; transition: opacity .24s, transform .24s;",
      `  transform: ${motion}; ${frame}`,
      "}",
      `.${key}__btn[aria-expanded="true"] ~ ${nav} { opacity: 1; visibility: visible; transform: none; }`,
      `${nav} a { color: inherit; text-decoration: none; }`,
      `${nav} a:hover { text-decoration: underline; }`,
      `${nav} :is(button, input, small) { font-size: 16px; }`,
      `@media (prefers-reduced-motion: reduce) { ${nav} { transition: none; } }`,
      ...styles.map((style) => style.replaceAll("&nav", nav).replaceAll("&btn", "." + key + "__btn")),
    ],
  };
}

export function menuLink(text, href = "#") {
  return `<a href="${href}">${text}</a>`;
}
