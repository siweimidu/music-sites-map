// 把 CSS / JS / 数据内联进 index.html：首屏只发一个请求
import fs from "node:fs";
const D = "D:/deepseek-harness/default-workspace/music-nav";
const css = fs.readFileSync(D + "/assets/style.css", "utf8");
const js = fs.readFileSync(D + "/assets/app.js", "utf8");
const html = fs.readFileSync(D + "/index.src.html", "utf8");
const data = JSON.parse(fs.readFileSync(D + "/nav-data.json", "utf8"));

const slim = {
  totals: data.totals,
  sites: data.sites.map((s) => ({ name: s.name, host: s.host, url: s.url, desc: s.desc, cat: s.cat, state: s.state })),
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
