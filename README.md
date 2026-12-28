# 音乐站地图

**151 个免费音乐下载站逐条实测，只有 84 个当场能用。** 这个仓库就是那 84 个的导航页。

🔗 **在线访问：<https://siweimidu.github.io/music-sites-map/>**

[![Pages](https://img.shields.io/badge/GitHub%20Pages-online-2ea44f?logo=github)](https://siweimidu.github.io/music-sites-map/)

---

## 数字口径（别被"150+"骗了）

| 项目 | 数量 | 说明 |
|---|---|---|
| 候选实测 | **151** | 从多源检索与榜单里收集到的域名，逐个请求过 |
| **当场可用** | **84** | 榜单里只有这些，其余一个都不放 |
| 需过验证 | 20 | 403/429 或 Cloudflare 挑战页，自动化过不去，已剔除 |
| 已失效 | 47 | 域名不解析、源站 5xx、被换成博彩/托管/反诈页，已剔除 |

页面上的四个数字与这张表完全一致：**151 候选 / 84 收录 / 59 精选 / 5 分类**。

## 这 84 个站怎么分类

| 分类 | 数量 | 举例 |
|---|---|---|
| 直接搜歌直接下 | 20 | mp3down.cc、米兔音乐、i 音乐、音乐搜索器 |
| 无损 / 高解析（多数要注册） | 15 | 51 无损音乐、无损音乐网、HiFiNi 音乐磁场 |
| 国际站与视频转音频 | 27 | MP3Download.net、cobalt、YTMP3、SaveFrom |
| 合法免费 / 可商用 | 18 | Jamendo、Free Music Archive、Mixkit、Freesound |
| 开源工具 | 4 | streamrip、deemix、spotDL、Nicotine+ |

## 怎么测的（三层，都是真跑）

1. **HTTP 层**：151 个域名逐个请求，记录状态码、页面标题、广告联盟脚本命中数、音频链接数。
2. **对照层**：同一站用真歌名和随机乱码各请求一次，比较音频链接增量——防止把导航栏里的"下载"两个字当成下载能力。
3. **浏览器层**：70 多个站用真实 Chromium 打开并输入「稻香」搜索，统计命中数、下载词、音频锚点；命令行判死的域名再用浏览器复查一遍（这样救回了 5 个误判站）。

**最终收录标准只有一条：当场能正常打开。** 浏览器里仍停在验证页、返回 403/404、或者内容已被替换的，一律不上榜。

## 页面特性

- **6 种语言**：简体中文 / 繁體中文 / English / Tiếng Việt / 한국어 / 日本語，右上角切换，选择写入 localStorage
- **响应式**：≥1180px 三列，900–1180px 两列，≤900px 两列（统计块横排），≤640px 单列
- **单文件交付**：CSS、JS、6 语言数据全部内联，首屏 0 个外部请求，本地 FCP 232ms
- **无广告、无统计、无后端**：纯静态，GitHub Pages 直接托管

## 目录

```
index.html          线上成品（CSS/JS/数据全部内联）
index.src.html      页面模板（开发用，不含数据）
assets/style.css    样式源文件
assets/app.js       交互 + i18n 引擎
nav-data.json       实测数据（含 6 语言描述）
nav-data.js         同上，浏览器版
i18n.json           6 语言词典
```

## 本机预览

```bash
node serve.mjs      # http://127.0.0.1:4173
```

## 重新测一遍

```bash
node verify.mjs      # 全量复跑，写 site-verify.json
node build-data.mjs  # 合并状态，只输出在线站
node polish.mjs      # 文案润色
node tag.mjs         # 生成能力标签
node i18n-data.mjs   # 生成 6 语言描述
node bundle.mjs      # 内联打包成单文件 index.html
```

## 版权边界

「直下」「无损」「国际转码」三类多为第三方解析站或资源站，下载内容归版权方；「可商用」一栏的 CC 授权作品按对应条款署名即可商用。
