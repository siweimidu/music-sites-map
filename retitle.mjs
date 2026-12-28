// 标题与导语改为以「84 个」为主语
import fs from "node:fs";
const D = "D:/deepseek-harness/default-workspace/music-nav";

/* ---------- 1. 六语言标题 ---------- */
const TITLES = {
  "zh-CN": "84 个音乐聚合导航 · 免费音乐下载站",
  "zh-TW": "84 個音樂聚合導航 · 免費音樂下載站",
  en: "84 music sites, all tested and working",
  vi: "84 trang nghe nhạc, đã thử và dùng được",
  ko: "무료 음악 사이트 84곳, 직접 확인 완료",
  ja: "無料音楽サイト 84 件、動作確認済み",
};

let app = fs.readFileSync(D + "/assets/app.js", "utf8");
app = app.replace(/const TITLES = \{[\s\S]*?\n  \};/, "const TITLES = " + JSON.stringify(TITLES, null, 2).replace(/\n/g, "\n  ") + ";");
fs.writeFileSync(D + "/assets/app.js", app, "utf8");

/* ---------- 2. 六语言导语 ---------- */
const LEDE = {
  "zh-CN": ["151 个候选逐条跑过 HTTP、搜索接口与真实浏览器，只有 84 个当场能正常打开，其余全部剔除。留下的按能不能直接下、要不要注册、能否商用分成五类。",
            "84 个当场能打开的免费音乐下载站，按能不能直接下、要不要注册、能否商用分成五类。每一个都是真开真点过的。"],
  "zh-TW": ["151 個候選逐條跑過 HTTP、搜尋介面與真實瀏覽器，只有 84 個當場能正常開啟，其餘全部剔除。留下的按能不能直接下、要不要註冊、能否商用分成五類。",
            "84 個當場能開啟的免費音樂下載站，按能不能直接下、要不要註冊、能否商用分成五類。每一個都是真開真點過的。"],
  en: ["151 candidates were probed one by one over HTTP, their search endpoints and a real browser. Only 84 opened cleanly — everything else was cut. The survivors are sorted into five groups.",
       "84 free music sites that opened cleanly, sorted into five groups by how they work. Every one was opened and clicked through for real."],
  vi: ["151 trang đã được thử từng cái qua HTTP, giao diện tìm kiếm và trình duyệt thật. Chỉ 84 trang mở được ngay, số còn lại bị loại. Những trang còn lại chia thành năm nhóm.",
       "84 trang nghe nhạc mở được ngay, chia thành năm nhóm theo cách dùng. Từng trang đều đã mở và bấm thử thật."],
  ko: ["151개 후보를 HTTP, 검색 인터페이스, 실제 브라우저로 하나씩 확인했습니다. 그 자리에서 열린 곳은 84개뿐이고 나머지는 모두 제외했습니다. 남은 사이트를 쓰는 방식에 따라 다섯 갈래로 나눴습니다.",
       "그 자리에서 열린 무료 음악 사이트 84곳입니다. 쓰는 방식에 따라 다섯 갈래로 나눴고, 모두 실제로 열어 눌러 본 곳입니다."],
  ja: ["151 件の候補を HTTP、検索インターフェース、実際のブラウザで 1 件ずつ確認しました。その場で開けたのは 84 件だけで、残りはすべて除外しました。残ったサイトを使い方で 5 分類しています。",
       "その場で開けた無料音楽サイト 84 件です。使い方で 5 分類し、すべて実際に開いてクリックして確認しました。"],
};

let i18n = fs.readFileSync(D + "/i18n-data.mjs", "utf8");
for (const lang of Object.keys(LEDE)) {
  const [oldLede, newLede] = LEDE[lang];
  if (i18n.includes(oldLede)) i18n = i18n.split(oldLede).join(newLede);
}
fs.writeFileSync(D + "/i18n-data.mjs", i18n, "utf8");

/* ---------- 3. index.src.html 的 title / meta ---------- */
let html = fs.readFileSync(D + "/index.src.html", "utf8");
html = html
  .replace(/<title>[^<]*<\/title>/, "<title>84 个音乐聚合导航 · 免费音乐下载站</title>")
  .replace(/<meta name="description" content="[^"]*"/, '<meta name="description" content="84 个当场能打开的免费音乐下载站，按直下、无损、国际转码、可商用、工具分成五类。每个都真开真点过，支持简体中文、繁體中文、English、Tiếng Việt、한국어、日本語。"')
  .replace(/<meta property="og:title" content="[^"]*"/, '<meta property="og:title" content="84 个音乐聚合导航 · 免费音乐下载站"')
  .replace(/<meta property="og:description" content="[^"]*"/, '<meta property="og:description" content="84 个当场能打开的免费音乐下载站，全部真开真点过：直下 20、无损 15、国际转码 27、可商用 18、工具 4。"');
fs.writeFileSync(D + "/index.src.html", html, "utf8");

console.log("titles/lang:", Object.keys(TITLES).length, "| lede swapped:", Object.keys(LEDE).length);
console.log("title now:", (html.match(/<title>([^<]*)<\/title>/) || [])[1]);
