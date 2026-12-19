const htmlLang = document.documentElement.lang;
export const lang = htmlLang === "en" || htmlLang === "zh-Hans" || htmlLang === "zh-Hant" ? htmlLang : "ja";
export const isZh = lang === "zh-Hans" || lang === "zh-Hant";

export function L(obj) { return (obj && (obj[lang] || obj.en || obj.ja)) || ""; }

const DICT = {
  ja: {
    loading: function (name) { return name + " を読み込み中…"; },
    loadFailed: function (msg) { return "フォントの読み込みに失敗しました（" + msg + "）"; },
    drawFailed: function (msg) { return "描画に失敗しました：" + msg; },
    saveFailed: "書き出しに失敗しました",
    preview: function (w, h, n) { return "プレビュー：" + w + " × " + h + " px（" + n + "文字）"; },
    exportSize: function (scale, w, h) { return "／書き出し " + scale + "倍で " + w + " × " + h + " px"; },
    overflow: " ⚠ 文字がキャンバスからはみ出しています",
    shrunk: function (size) { return "／自動縮小: 文字サイズ " + size; }
  },
  en: {
    loading: function (name) { return "Loading " + name + "…"; },
    loadFailed: function (msg) { return "Failed to load the font (" + msg + ")"; },
    drawFailed: function (msg) { return "Failed to render: " + msg; },
    saveFailed: "Failed to export the image",
    preview: function (w, h, n) { return "Preview: " + w + " × " + h + " px (" + n + " characters)"; },
    exportSize: function (scale, w, h) { return " / Export at " + scale + "×: " + w + " × " + h + " px"; },
    overflow: " ⚠ The text overflows the canvas",
    shrunk: function (size) { return " / Auto-shrink: font size " + size; }
  },
  "zh-Hans": {
    loading: function (name) { return "正在加载字体「" + name + "」…（文件较大，首次需要等待一会儿）"; },
    loadingPct: function (name, pct, mb) { return "正在加载字体「" + name + "」… " + pct + "%（共 " + mb + " MB）"; },
    loadFailed: function (msg) { return "字体加载失败（" + msg + "）。可能是网络无法访问字体服务器，请检查网络后点击「重新加载」。"; },
    noOpentype: "解析字体所需的组件未能加载",
    stalled: "下载长时间没有进展",
    retry: "重新加载",
    drawFailed: function (msg) { return "绘制失败：" + msg; },
    saveFailed: "导出失败",
    preview: function (w, h, n) { return "预览：" + w + " × " + h + " px（" + n + " 个字）"; },
    exportSize: function (scale, w, h) { return "／导出 " + scale + " 倍：" + w + " × " + h + " px"; },
    overflow: " ⚠ 文字超出了画布",
    shrunk: function (size) { return "／已自动缩小：字号 " + size; },
    missing: function (chars) { return " ⚠ 当前字体里没有这些字：" + chars; }
  },
  "zh-Hant": {
    loading: function (name) { return "正在載入字型「" + name + "」…（檔案較大，第一次需要稍等一下）"; },
    loadingPct: function (name, pct, mb) { return "正在載入字型「" + name + "」… " + pct + "%（共 " + mb + " MB）"; },
    loadFailed: function (msg) { return "字型載入失敗（" + msg + "）。可能是網路無法連到字型伺服器，請檢查網路後點選「重新載入」。"; },
    noOpentype: "解析字型所需的元件未能載入",
    stalled: "下載很久都沒有進度",
    retry: "重新載入",
    drawFailed: function (msg) { return "繪製失敗：" + msg; },
    saveFailed: "匯出失敗",
    preview: function (w, h, n) { return "預覽：" + w + " × " + h + " px（" + n + " 個字）"; },
    exportSize: function (scale, w, h) { return "／匯出 " + scale + " 倍：" + w + " × " + h + " px"; },
    overflow: " ⚠ 文字超出了畫布",
    shrunk: function (size) { return "／已自動縮小：字級 " + size; },
    missing: function (chars) { return " ⚠ 目前的字型沒有這些字：" + chars; }
  }
};

export const T = DICT[lang];
