// 为每个站点提炼标签，供 6 语言模板生成描述
import fs from "node:fs";
const D = "D:/deepseek-harness/default-workspace/music-nav";
const d = JSON.parse(fs.readFileSync(D + "/nav-data.json", "utf8"));

const RULES = [
  ["needsAccount", /注册|登录|会员|VIP|积分|账号/],
  ["lossless", /无损|FLAC|APE|DSD|WAV|24BIT|Hi-Res|母带/i],
  ["converter", /YouTube|转 MP3|转音频|转换|解析.*链接|粘链接|视频转|转 MP4/i],
  ["licensed", /CC |免版税|可商用|授权|公版|免授权/],
  ["selfHost", /命令行|部署|客户端|自托管|Soulseek/],
  ["hasAds", /有广告位|有广告|广告位/],
  ["noAccount", /无需注册|免账号|不用注册|不用登录|无需登录/],
  ["searchFirst", /搜|关键词|搜索/],
];

for (const s of d.sites) {
  const text = `${s.desc} ${s.name}`;
  const tags = {};
  for (const [k, re] of RULES) tags[k] = re.test(text);
  // 「无需注册」不能被判成需要注册
  const noAcc = /无需注册|免账号|不用注册|不用登录|无需登录|不用註冊/.test(text);
  if (noAcc) { tags.needsAccount = false; tags.noAccount = true; }
  if (tags.converter) tags.searchFirst = false;
  s.tags = tags;
}

fs.writeFileSync(D + "/nav-data.json", JSON.stringify(d, null, 1));
const stat = (k) => d.sites.filter((s) => s.tags[k]).length;
console.log(JSON.stringify({
  total: d.sites.length,
  needsAccount: stat("needsAccount"), lossless: stat("lossless"), converter: stat("converter"),
  licensed: stat("licensed"), selfHost: stat("selfHost"), hasAds: stat("hasAds"),
}));
