// 内联 CSS / JS / 数据（含 6 语言词典）→ 单文件 index.html
import fs from "node:fs";
const D = "D:/deepseek-harness/default-workspace/music-nav";
const css = fs.readFileSync(D + "/assets/style.css", "utf8");
const js = fs.readFileSync(D + "/assets/app.js", "utf8");
const html = fs.readFileSync(D + "/index.src.html", "utf8");
const data = JSON.parse(fs.readFileSync(D + "/nav-data.json", "utf8"));

const slim = {
  generated: data.generated,
  totals: data.totals,
  ui: data.ui,
  sites: data.sites.map((s) => ({
    name: s.name,
    host: s.host,
    url: s.url,
    desc: s.desc,
    descTw: s.descTw,
    descI18n: s.descI18n,
    cat: s.cat,
    state: s.state,
  })),
};
const dataJs = "window.NAV_DATA=" + JSON.stringify(slim).replace(/</g, "\\u003c") + ";";

const minCss = css
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/\n\s*\n/g, "\n")
  .trim();

let out = html
  .replace(/<link rel="stylesheet" href="assets\/style.css" \/>/, "<style>\n" + minCss + "\n</style>")
  .replace(
    /<script src="nav-data.js"><\/script>\s*<script src="assets\/app.js"><\/script>/,
    "<script>" + dataJs + "</script>\n<script>\n" + js + "\n</script>"
  );

fs.writeFileSync(D + "/index.html", out, "utf8");
console.log("index.html", out.length, "bytes | css", minCss.length, "| js", js.length, "| data", dataJs.length);
