import fs from "node:fs";
const D = "D:/deepseek-harness/default-workspace/music-nav";

const NEO =
  '<div class="ticker__track">' +
  '<span>直下 20</span><span>无损 15</span><span>国际转码 27</span>' +
  '<span>可商用 18</span><span>工具 4</span>' +
  '<span class="ticker__note">84 个站全部当场验证可打开</span>' +
  "</div>";

for (const f of ["index.src.html", "index.html"]) {
  const p = D + "/" + f;
  let s = fs.readFileSync(p, "utf8");
  s = s.replace(/<div class="ticker__track">[\s\S]*?<\/div>/, NEO);
  // 若内联版仍是跑马灯 JS 留下的旧文案，一并清掉
  s = s.replace(/<span>站挂了就换下一个<\/span>/g, "");
  fs.writeFileSync(p, s, "utf8");
  console.log(f, "note:", s.includes("ticker__note"), "old:", s.includes("站挂了就换下一个"));
}
