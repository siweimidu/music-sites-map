// 生成 6 语言词典 + 繁体描述，产出 i18n.js（构建时内联）
import fs from "node:fs";
const D = "D:/deepseek-harness/default-workspace/music-nav";
const d = JSON.parse(fs.readFileSync(D + "/nav-data.json", "utf8"));

/* ---------- 简体 → 繁体 常用字映射（只覆盖描述里实际出现的字） ---------- */
const S2T = {
  个: "個", 专: "專", 与: "與", 乐: "樂", 传: "傳", 会: "會", 体: "體", 关: "關", 册: "冊", 写: "寫",
  净: "淨", 几: "幾", 动: "動", 区: "區", 华: "華", 单: "單", 厂: "廠", 双: "雙", 发: "發", 号: "號",
  后: "後", 听: "聽", 员: "員", 响: "響", 图: "圖", 场: "場", 坛: "壇", 声: "聲", 壳: "殼", 备: "備",
  够: "夠", 宝: "寶", 导: "導", 带: "帶", 干: "幹", 广: "廣", 库: "庫", 应: "應", 开: "開", 张: "張",
  归: "歸", 录: "錄", 戏: "戲", 拦: "攔", 挂: "掛", 损: "損", 换: "換", 数: "數", 无: "無", 时: "時",
  机: "機", 权: "權", 条: "條", 来: "來", 极: "極", 样: "樣", 档: "檔", 欧: "歐", 没: "沒", 测: "測",
  点: "點", 烧: "燒", 热: "熱", 独: "獨", 环: "環", 现: "現", 画: "畫", 着: "著", 种: "種", 积: "積",
  称: "稱", 税: "稅", 筛: "篩", 简: "簡", 类: "類", 级: "級", 纯: "純", 线: "線", 细: "細", 结: "結",
  给: "給", 绪: "緒", 缓: "緩", 网: "網", 脚: "腳", 节: "節", 装: "裝", 见: "見", 规: "規", 视: "視",
  许: "許", 论: "論", 词: "詞", 试: "試", 详: "詳", 语: "語", 账: "賬", 质: "質", 费: "費", 资: "資",
  车: "車", 轨: "軌", 转: "轉", 轻: "輕", 载: "載", 辑: "輯", 输: "輸", 迁: "遷", 还: "還", 这: "這",
  进: "進", 适: "適", 选: "選", 采: "採", 里: "裡", 钮: "鈕", 铃: "鈴", 链: "鏈", 键: "鍵", 韩: "韓",
  页: "頁", 频: "頻", 风: "風", 馆: "館", 齐: "齊", 台: "臺", 云: "雲", 里節: "裡",
};
const toTw = (s) => [...s].map((c) => S2T[c] || c).join("");

for (const s of d.sites) s.descTw = toTw(s.desc);

/* ---------- UI 词典 ---------- */
const UI = {
  "zh-CN": {
    name: "简体中文",
    eyebrow: "独立实测 · 2026-12-28 复核",
    h1a: "免费音乐", h1b: "下载站地图",
    lede: "151 个候选逐条跑过 HTTP、搜索接口与真实浏览器，只有 84 个当场能正常打开，其余全部剔除。留下的按能不能直接下、要不要注册、能否商用分成五类。",
    statTested: "候选实测", statOnline: "收录可用", statCurated: "精选条目", statCats: "用途分类",
    tickDirect: "直下", tickLossless: "无损", tickGlobal: "国际转码", tickLicensed: "可商用", tickTools: "工具",
    tickNote: "84 个站全部当场验证可打开",
    search: "搜站名、域名或用途，比如「无损」「flac」",
    chipAll: "全部", chipDirect: "直接下", chipLossless: "无损", chipGlobal: "国际转码", chipLicensed: "可商用", chipTools: "工具",
    empty: "没有匹配的站点。换个词，或点「全部」。",
    online: "在线", open: "打开",
    noteTitle: "怎么测的",
    note1: "HTTP 层：151 个域名逐个请求，记状态码、标题、广告联盟脚本命中与音频链接数。",
    note2: "对照层：同一站用真歌名和随机乱码各搜一次，比音频链接增量，防止把导航里的「下载」二字当能力。",
    note3: "浏览器层：70 多个站真开真搜，输入「稻香」数命中、下载词与音频锚点。",
    note4: "收录标准：只收当场能正常打开的站。命令行判死的用真实浏览器复查，仍停在验证页或打不开的直接剔除。",
    footerLine: "前三类多为第三方解析站或资源站，下载内容归版权方；「可商用」一栏的 CC 授权作品按对应条款署名即可商用。",
    footerMeta: "数据生成于 2026-12-28 · 每周复跑一次 · 站挂了就换下一个",
    github: "GitHub", lang: "语言",
    tpl: { direct: "搜歌名直接下载", converter: "粘链接转成音频", licensed: "免版税，可商用", selfHost: "命令行 / 客户端工具", lossless: "有无损格式", account: "需注册", noAccount: "无需注册", ads: "有广告位" },
  },
  "zh-TW": {
    name: "繁體中文",
    eyebrow: "獨立實測 · 2026-12-28 複核",
    h1a: "免費音樂", h1b: "下載站地圖",
    lede: "151 個候選逐條跑過 HTTP、搜尋介面與真實瀏覽器，只有 84 個當場能正常開啟，其餘全部剔除。留下的按能不能直接下、要不要註冊、能否商用分成五類。",
    statTested: "候選實測", statOnline: "收錄可用", statCurated: "精選條目", statCats: "用途分類",
    tickDirect: "直下", tickLossless: "無損", tickGlobal: "國際轉碼", tickLicensed: "可商用", tickTools: "工具",
    tickNote: "84 個站全部當場驗證可開啟",
    search: "搜站名、網域或用途，例如「無損」「flac」",
    chipAll: "全部", chipDirect: "直接下", chipLossless: "無損", chipGlobal: "國際轉碼", chipLicensed: "可商用", chipTools: "工具",
    empty: "沒有符合的站點。換個詞，或點「全部」。",
    online: "在線", open: "開啟",
    noteTitle: "怎麼測的",
    note1: "HTTP 層：151 個網域逐個請求，記錄狀態碼、標題、廣告聯盟腳本命中與音訊連結數。",
    note2: "對照層：同一站用真歌名和隨機亂碼各搜一次，比音訊連結增量，避免把導覽裡的「下載」二字當能力。",
    note3: "瀏覽器層：70 多個站真開真搜，輸入「稻香」數命中、下載詞與音訊錨點。",
    note4: "收錄標準：只收當場能正常開啟的站。命令列判死的用真實瀏覽器複查，仍停在驗證頁或打不開的直接剔除。",
    footerLine: "前三類多為第三方解析站或資源站，下載內容歸版權方；「可商用」一欄的 CC 授權作品按對應條款署名即可商用。",
    footerMeta: "資料生成於 2026-12-28 · 每週複跑一次 · 站掛了就換下一個",
    github: "GitHub", lang: "語言",
    tpl: { direct: "搜歌名直接下載", converter: "貼連結轉成音訊", licensed: "免版稅，可商用", selfHost: "命令列 / 客戶端工具", lossless: "有無損格式", account: "需註冊", noAccount: "無需註冊", ads: "有廣告位" },
  },
  en: {
    name: "English",
    eyebrow: "Independently tested · rechecked 2026-12-28",
    h1a: "Free music", h1b: "download map",
    lede: "151 candidates were probed one by one over HTTP, their search endpoints and a real browser. Only 84 opened cleanly — everything else was cut. The survivors are sorted into five groups.",
    statTested: "tested", statOnline: "listed", statCurated: "hand-picked", statCats: "categories",
    tickDirect: "direct", tickLossless: "lossless", tickGlobal: "converters", tickLicensed: "licensed", tickTools: "tools",
    tickNote: "all 84 opened on the spot",
    search: "Search by name, domain or purpose — try “flac” or “lossless”",
    chipAll: "All", chipDirect: "Direct", chipLossless: "Lossless", chipGlobal: "Converters", chipLicensed: "Licensed", chipTools: "Tools",
    empty: "Nothing matched. Try another word, or hit All.",
    online: "online", open: "Open",
    noteTitle: "How it was tested",
    note1: "HTTP layer: 151 domains requested one by one, logging status, title, ad-network script hits and audio links.",
    note2: "Control layer: each site was searched twice — real song title vs. random string — and the audio-link delta compared, so nav labels like “download” don't count as capability.",
    note3: "Browser layer: 70+ sites opened and searched for real; hit counts, download words and audio anchors tallied.",
    note4: "Listing rule: only sites that opened cleanly were kept. Anything dead from the command line got a second look in a real browser; still blocked or broken meant removal.",
    footerLine: "The first three groups are third-party parsers or archives — downloaded content belongs to its rights holders. CC-licensed tracks in the Licensed group can be used commercially with attribution.",
    footerMeta: "Data generated 2026-12-28 · re-run weekly · if a site dies, move on",
    github: "GitHub", lang: "Language",
    tpl: { direct: "Search a track and download", converter: "Paste a link, get audio", licensed: "Royalty-free, commercial use", selfHost: "CLI or desktop tool", lossless: "FLAC available", account: "Sign-up needed", noAccount: "No account needed", ads: "Has ad slots" },
  },
  vi: {
    name: "Tiếng Việt",
    eyebrow: "Tự kiểm chứng · rà lại 2026-12-28",
    h1a: "Bản đồ trang", h1b: "tải nhạc miễn phí",
    lede: "151 trang đã được thử từng cái qua HTTP, giao diện tìm kiếm và trình duyệt thật. Chỉ 84 trang mở được ngay, số còn lại bị loại. Những trang còn lại chia thành năm nhóm.",
    statTested: "đã thử", statOnline: "đang có", statCurated: "tuyển chọn", statCats: "nhóm",
    tickDirect: "tải trực tiếp", tickLossless: "lossless", tickGlobal: "chuyển đổi", tickLicensed: "bản quyền mở", tickTools: "công cụ",
    tickNote: "cả 84 trang đều mở được ngay",
    search: "Tìm theo tên, tên miền hoặc mục đích — thử “flac” hay “lossless”",
    chipAll: "Tất cả", chipDirect: "Tải trực tiếp", chipLossless: "Lossless", chipGlobal: "Chuyển đổi", chipLicensed: "Bản quyền mở", chipTools: "Công cụ",
    empty: "Không có trang nào khớp. Thử từ khác, hoặc bấm Tất cả.",
    online: "hoạt động", open: "Mở",
    noteTitle: "Đã kiểm tra thế nào",
    note1: "Tầng HTTP: gửi yêu cầu tới 151 tên miền, ghi mã trạng thái, tiêu đề, dấu vết script quảng cáo và số liên kết âm thanh.",
    note2: "Tầng đối chứng: mỗi trang tìm hai lần — tên bài thật và chuỗi ngẫu nhiên — rồi so chênh lệch liên kết âm thanh, để chữ “download” trên menu không bị tính là năng lực.",
    note3: "Tầng trình duyệt: hơn 70 trang mở và tìm thật, đếm số lần khớp, từ tải xuống và liên kết âm thanh.",
    note4: "Tiêu chí: chỉ giữ trang mở được ngay. Trang bị đánh chết từ dòng lệnh sẽ được thử lại bằng trình duyệt thật; vẫn chặn thì loại.",
    footerLine: "Ba nhóm đầu phần lớn là trang phân tích hoặc kho tài nguyên của bên thứ ba — nội dung tải về thuộc chủ bản quyền. Nhạc CC trong nhóm Bản quyền mở dùng thương mại được nếu ghi nguồn.",
    footerMeta: "Dữ liệu tạo 2026-12-28 · chạy lại hằng tuần · trang chết thì đổi trang khác",
    github: "GitHub", lang: "Ngôn ngữ",
    tpl: { direct: "Tìm bài và tải trực tiếp", converter: "Dán liên kết, nhận âm thanh", licensed: "Miễn phí bản quyền, dùng thương mại", selfHost: "Công cụ dòng lệnh hoặc desktop", lossless: "Có định dạng lossless", account: "Cần đăng ký", noAccount: "Không cần tài khoản", ads: "Có chỗ quảng cáo" },
  },
  ko: {
    name: "한국어",
    eyebrow: "직접 검증 · 2026-12-28 재확인",
    h1a: "무료 음악", h1b: "다운로드 지도",
    lede: "151개 후보를 HTTP, 검색 인터페이스, 실제 브라우저로 하나씩 확인했습니다. 그 자리에서 열린 곳은 84개뿐이고 나머지는 모두 제외했습니다. 남은 사이트를 쓰는 방식에 따라 다섯 갈래로 나눴습니다.",
    statTested: "검증", statOnline: "수록", statCurated: "엄선", statCats: "분류",
    tickDirect: "직접 다운로드", tickLossless: "무손실", tickGlobal: "변환", tickLicensed: "라이선스", tickTools: "도구",
    tickNote: "84개 모두 그 자리에서 열림",
    search: "이름, 도메인, 용도로 검색 — “flac”, “무손실” 시도",
    chipAll: "전체", chipDirect: "직접 다운로드", chipLossless: "무손실", chipGlobal: "변환", chipLicensed: "라이선스", chipTools: "도구",
    empty: "일치하는 사이트가 없습니다. 다른 단어를 넣거나 전체를 누르세요.",
    online: "정상", open: "열기",
    noteTitle: "어떻게 검증했나",
    note1: "HTTP 계층: 151개 도메인에 하나씩 요청해 상태 코드, 제목, 광고 스크립트 흔적, 오디오 링크 수를 기록했습니다.",
    note2: "대조 계층: 같은 사이트를 실제 곡명과 무작위 문자열로 각각 검색해 오디오 링크 증가분을 비교했습니다. 메뉴의 “다운로드” 글자를 기능으로 세지 않기 위해서입니다.",
    note3: "브라우저 계층: 70개 넘는 사이트를 실제로 열어 검색하고 일치 수, 다운로드 단어, 오디오 링크를 세었습니다.",
    note4: "수록 기준: 그 자리에서 정상적으로 열린 곳만 남겼습니다. 명령줄에서 죽은 곳은 실제 브라우저로 다시 확인했고, 여전히 막히면 제외했습니다.",
    footerLine: "앞의 세 갈래는 대부분 제3자 파서나 자료 사이트이며 내려받은 콘텐츠의 권리는 권리자에게 있습니다. 라이선스 갈래의 CC 음원은 출처를 밝히면 상업적 사용이 가능합니다.",
    footerMeta: "데이터 생성 2026-12-28 · 매주 재검증 · 죽은 사이트는 다음 것으로",
    github: "GitHub", lang: "언어",
    tpl: { direct: "곡명으로 검색해 바로 다운로드", converter: "링크를 붙여 오디오로 변환", licensed: "로열티 프리, 상업적 사용 가능", selfHost: "명령줄 또는 데스크톱 도구", lossless: "무손실 지원", account: "가입 필요", noAccount: "가입 불필요", ads: "광고 자리 있음" },
  },
  ja: {
    name: "日本語",
    eyebrow: "独自検証 · 2026-12-28 再確認",
    h1a: "無料音楽", h1b: "ダウンロード地図",
    lede: "151 件の候補を HTTP、検索インターフェース、実際のブラウザで 1 件ずつ確認しました。その場で開けたのは 84 件だけで、残りはすべて除外しました。残ったサイトを使い方で 5 分類しています。",
    statTested: "検証", statOnline: "収録", statCurated: "厳選", statCats: "分類",
    tickDirect: "直接 DL", tickLossless: "ロスレス", tickGlobal: "変換", tickLicensed: "ライセンス", tickTools: "ツール",
    tickNote: "84 件すべてその場で開けました",
    search: "名前・ドメイン・用途で検索 — 「flac」「ロスレス」など",
    chipAll: "すべて", chipDirect: "直接 DL", chipLossless: "ロスレス", chipGlobal: "変換", chipLicensed: "ライセンス", chipTools: "ツール",
    empty: "一致するサイトがありません。別の語を入れるか「すべて」を押してください。",
    online: "稼働中", open: "開く",
    noteTitle: "検証の方法",
    note1: "HTTP 層：151 ドメインへ 1 件ずつリクエストし、ステータス、タイトル、広告スクリプトの痕跡、音声リンク数を記録。",
    note2: "対照層：同じサイトを実在の曲名とランダム文字列で検索し、音声リンクの増分を比較。メニューの「ダウンロード」という文字を機能と数えないためです。",
    note3: "ブラウザ層：70 以上を実際に開いて検索し、一致数、ダウンロード語、音声リンクを集計。",
    note4: "収録基準：その場で正常に開いたものだけ。コマンドラインで落ちたものは実ブラウザで再確認し、それでも遮断されるなら除外。",
    footerLine: "最初の 3 分類は主に第三者の解析サイトや資料サイトで、取得した内容の権利は権利者に帰属します。ライセンス分類の CC 音源はクレジット表記で商用利用できます。",
    footerMeta: "データ生成 2026-12-28 · 週次で再検証 · 落ちたら次へ",
    github: "GitHub", lang: "言語",
    tpl: { direct: "曲名で検索して直接ダウンロード", converter: "リンクを貼って音声に変換", licensed: "ロイヤリティフリー、商用可", selfHost: "コマンドライン / デスクトップ", lossless: "ロスレス対応", account: "登録が必要", noAccount: "登録不要", ads: "広告枠あり" },
  },
};

/* 站点描述多语言 */
for (const s of d.sites) {
  s.descI18n = {};
  for (const lang of ["en", "vi", "ko", "ja"]) {
    const t = UI[lang].tpl;
    const parts = [];
    parts.push(s.tags.converter ? t.converter : s.tags.licensed ? t.licensed : s.tags.selfHost ? t.selfHost : t.direct);
    if (s.tags.lossless) parts.push(t.lossless);
    if (s.tags.needsAccount) parts.push(t.account);
    else if (s.tags.noAccount) parts.push(t.noAccount);
    if (s.tags.hasAds) parts.push(t.ads);
    s.descI18n[lang] = parts.join(" · ");
  }
}

d.ui = UI;
fs.writeFileSync(D + "/i18n.json", JSON.stringify({ ui: UI }, null, 1));
fs.writeFileSync(D + "/nav-data.json", JSON.stringify(d, null, 1));
fs.writeFileSync(D + "/nav-data.js", "window.NAV_DATA=" + JSON.stringify(d).replace(/</g, "\\u003c") + ";", "utf8");
console.log("langs", Object.keys(UI).length, "| tw sample:", d.sites[0].descTw, "| en sample:", d.sites[0].descI18n.en);


