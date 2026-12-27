/**
 * 確認用（/preview/）の描画。試作第9版の画面構成で、
 * ルートの js/content-data.js（CSV から生成）を読む。
 */
(function () {
  "use strict";

  var LOGO = "../assets/logo.png";
  var SITE = "https://jichikai-kmr-hl.github.io/";
  var PAGE = document.body.getAttribute("data-page") || "home";
  var app = document.getElementById("app");

  var USEFUL = [
    { id: "gomi", name: "ごみ・資源", ic: '<path d="M10 16h28l-2 24H12z"/><path d="M8 16h32"/><path d="M18 16V12h12v4"/><path d="M20 22v12M28 22v12"/>', items: [
      { url: "https://www.city.funabashi.lg.jp/kurashi/gomi/index.html", title: "船橋市 ごみ・リサイクル（総合）", desc: "市公式 · 分別・収集の案内一覧" },
      { url: "https://www.city.funabashi.lg.jp/kurashi/gomi/001/index.html", title: "家庭ごみの出し方・収集日", desc: "市公式 · 収集日・出し方の記事一覧" },
      { url: "https://www.city.funabashi.lg.jp/kurashi/gomi/001/syuusyuubi.html", title: "家庭ごみの収集日", desc: "市公式 · 収集日の案内" },
      { url: "https://www.city.funabashi.lg.jp/kurashi/gomi/001/p001523.html", title: "地域別収集日一覧", desc: "市公式 · 町名から収集日を確認" },
      { url: "https://www.city.funabashi.lg.jp/kurashi/gomi/001/bunnbetu.html", title: "家庭ごみの分別", desc: "市公式 · 分別の基本・アプリ案内" },
      { url: "https://www.city.funabashi.lg.jp/kurashi/gomi/001/dasikata.html", title: "家庭ごみの出し方", desc: "市公式 · 可燃・不燃・資源など" },
      { url: "https://www.city.funabashi.lg.jp/kurashi/gomi/001/5353.html", title: "50音別ごみ分別一覧表", desc: "市公式 · 品目から分別を調べる" }
    ]},
    { id: "shinsei", name: "各種申請・手続き", ic: '<rect x="12" y="8" width="24" height="32" rx="3"/><path d="M18 18h12M18 24h12M18 30h8"/>', items: [
      { url: "https://www.city.funabashi.lg.jp/", title: "船橋市 公式ホームページ", desc: "市トップ" },
      { url: "https://www.city.funabashi.lg.jp/kurashi/index.html", title: "暮らし・手続き", desc: "市公式 · 住民票・戸籍・各種手続き" },
      { url: "https://www.city.funabashi.lg.jp/kurashi/online/index.html", title: "オンライン申請・届出サービス", desc: "市公式 · 電子申請の入口" },
      { url: "https://www.city.funabashi.lg.jp/kurashi/online/p077332.html", title: "船橋市のオンライン申請（スマート申請）", desc: "市公式 · 申請サービスの案内" }
    ]},
    { id: "bousai", name: "防災・安全", ic: '<path d="M24 6l16 6v12c0 10-7 16-16 18C15 40 8 34 8 24V12z"/><path d="M24 16v10"/><circle cx="24" cy="31" r="1.6" fill="currentColor"/>', items: [
      { url: "https://www.city.funabashi.lg.jp/bousai/index.html", title: "船橋市防災ポータルサイト", desc: "市公式 · 防災情報の総合入口" },
      { url: "https://www.city.funabashi.lg.jp/bousai/hazardmap/index.html", title: "船橋市ハザードマップ", desc: "市公式 · 洪水・地震・津波など" },
      { url: "https://www.city.funabashi.lg.jp/bousai/map/index.html", title: "各種防災マップ", desc: "市公式 · マップ・避難関連情報" },
      { url: "https://www.city.funabashi.lg.jp/bousai/map/p009037.html", title: "ハザードマップの閲覧方法", desc: "市公式 · 使い方の説明" }
    ]},
    { id: "kenkou", name: "健康・福祉・子育て", ic: '<path d="M24 40s-14-8.5-14-18a8 8 0 0 1 14-5 8 8 0 0 1 14 5c0 9.5-14 18-14 18z"/>', items: [
      { url: "https://www.city.funabashi.lg.jp/kenkou/index.html", title: "健康・福祉・衛生", desc: "市公式 · 健康・医療・衛生の総合" },
      { url: "https://www.city.funabashi.lg.jp/kenkou/fukushi/index.html", title: "福祉", desc: "市公式 · 福祉制度・支援" },
      { url: "https://www.city.funabashi.lg.jp/kenkou/kaigo/index.html", title: "介護保険", desc: "市公式 · 介護の手続き・サービス" },
      { url: "https://www.city.funabashi.lg.jp/kodomo/index.html", title: "子ども・子育て", desc: "市公式 · 子育て支援の総合" },
      { url: "https://www.city.funabashi.lg.jp/kodomo/hoiku/index.html", title: "保育・幼稚園など", desc: "市公式 · 保育施設の案内" }
    ]},
    { id: "other", name: "その他", ic: '<circle cx="14" cy="24" r="3" fill="currentColor"/><circle cx="24" cy="24" r="3" fill="currentColor"/><circle cx="34" cy="24" r="3" fill="currentColor"/>', items: [
      { url: "https://www.city.funabashi.lg.jp/shisei/kouhou/index.html", title: "市の広報・お知らせ", desc: "船橋市公式" },
      { url: "https://www.city.funabashi.lg.jp/shisei/kouhou/001/01/p001969.html", title: "広報ふなばし（最新号）", desc: "市公式 · 市広報紙の閲覧" }
    ]}
  ];

  var SUBSCRIBE = {
    intro: "お使いの電子メールアドレスがあれば登録できます。Yahooメールや、携帯電話会社から割り当てられたメールアドレス、Outlook など、今お使いのメールのままで大丈夫です。新しい情報のお知らせメールが要らない方は、登録しなくて大丈夫です。その場合は、週に1回ほど、このホームページをご覧ください。",
    how: "下のボタンを押すとメールアプリが開きます。件名も本文も空のままで、<strong>送信</strong>を押してください。",
    mailtoSub: "mailto:jichikaikmrhlpr%2Bsubscribe@googlegroups.com",
    mailtoUnsub: "mailto:jichikaikmrhlpr%2Bunsubscribe@googlegroups.com",
    addrSub: "jichikaikmrhlpr+subscribe@googlegroups.com",
    addrUnsub: "jichikaikmrhlpr+unsubscribe@googlegroups.com"
  };

  var MENU = [
    { v: "news", href: "news.html", n: "お知らせ", d: "自治会からの連絡", ic: '<path d="M8 20v8h6l16 9V11L14 20H8z"/><path d="M30 18c3 2 3 10 0 12"/><path d="M35 13c6 4 6 18 0 22"/><path d="M14 28l3 10h5l-2-9"/>' },
    { v: "handouts", href: "handouts.html", n: "各種情報・チラシ", d: "配布物・ポスター", ic: '<path d="M6 12h13l4 5h19v23H6z"/><path d="M6 23h36"/>' },
    { v: "newsletters", href: "newsletters.html", n: "広報 タウンタウン", d: "", ic: '<rect x="9" y="6" width="30" height="36" rx="3"/><path d="M15 14h12M15 14v8h12v-8"/><path d="M31 14h3M31 19h3M15 28h19M15 34h19"/>' },
    { v: "events", href: "events.html", n: "行事予定", d: "自治会の予定", ic: '<rect x="7" y="10" width="34" height="31" rx="3"/><path d="M7 19h34M16 6v8M32 6v8"/><circle cx="17" cy="27" r="1.6" fill="currentColor"/><circle cx="24" cy="27" r="1.6" fill="currentColor"/><circle cx="31" cy="27" r="1.6" fill="currentColor"/><circle cx="17" cy="34" r="1.6" fill="currentColor"/><circle cx="24" cy="34" r="1.6" fill="currentColor"/>' },
    { v: "useful", href: "useful.html", n: "生活情報", d: "船橋市のゴミ・申請", ic: '<path d="M6 23L24 8l18 15"/><path d="M11 20v20h26V20"/><path d="M20 40V29h8v11"/>' },
    { v: "subscribe", href: "subscribe.html", n: "メール配信登録", d: "新着をメールで受信", ic: '<rect x="6" y="11" width="36" height="26" rx="3"/><path d="M7 13l17 13 17-13"/>' }
  ];

  var YEAR_META = {
    news: { title: "お知らせ", past: "過去のお知らせ（年別）", back: "← お知らせに戻る", tone: "blue", unit: "件" },
    handouts: { title: "各種情報・チラシ", past: "過去の各種情報・チラシ（年別）", back: "← 各種情報・チラシに戻る", tone: "blue", unit: "件" },
    newsletters: { title: "広報 タウンタウン", past: "過去の広報紙（年別）", back: "← 広報 タウンタウンに戻る", tone: "green", unit: "号" },
    events: { title: "行事予定", past: "過去の行事予定（年別）", back: "← 行事予定に戻る", tone: "green", unit: "件" }
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  /** https:// またはサイト内相対パス。javascript: / data: / // などは拒否。mailto は必要箇所だけ許可。 */
  function isSafeUrl(url, opts) {
    opts = opts || {};
    var raw = String(url == null ? "" : url);
    if (/[\u0000-\u001F\u007F]/.test(raw)) return false;
    var u = raw.trim();
    if (!u) return false;
    if (/\s/.test(u)) return false;
    if (u.indexOf("//") === 0 || u.indexOf("\\\\") === 0) return false;
    var lower = u.toLowerCase();
    if (lower.indexOf("https://") === 0) return true;
    if (opts.mailto && lower.indexOf("mailto:") === 0) return true;
    if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(u)) return false;
    if (u.indexOf("\\") >= 0) return false;
    return true;
  }
  function safeUrl(url, opts) {
    return isSafeUrl(url, opts) ? String(url).trim() : "";
  }
  function pad(n) { n = Number(n); return (n < 10 ? "0" : "") + n; }
  function ymd(d) {
    if (!d || d.length < 10) return esc(d);
    return esc(d.slice(0, 4) + "/" + d.slice(5, 7) + "/" + d.slice(8, 10));
  }
  function wd(y, m, d) { return "日月火水木金土"[new Date(y, m - 1, d).getDay()]; }

  function todayIsoTokyo() {
    try {
      var fmt = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit"
      });
      var parts = fmt.formatToParts(new Date());
      var y = "", m = "", d = "";
      parts.forEach(function (p) {
        if (p.type === "year") y = p.value;
        if (p.type === "month") m = p.value;
        if (p.type === "day") d = p.value;
      });
      if (/^\d{4}$/.test(y) && /^\d{2}$/.test(m) && /^\d{2}$/.test(d)) return y + "-" + m + "-" + d;
    } catch (e) { /* 端末の日付 */ }
    var now = new Date();
    return now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate());
  }

  function currentYear() {
    return new Date().getFullYear();
  }

  function recentCutoffIso() {
    var now = new Date();
    var cutoff = new Date(now.getFullYear(), now.getMonth() - 3, now.getDate());
    return cutoff.getFullYear() + "-" + pad(cutoff.getMonth() + 1) + "-" + pad(cutoff.getDate());
  }

  function monthEndIso(year, month) {
    var last = new Date(year, month, 0).getDate();
    return year + "-" + pad(month) + "-" + pad(last);
  }

  function newsIsRecent(n) {
    return !!(n && n.date && String(n.date) >= recentCutoffIso());
  }

  function handoutIsRecent(x) {
    if (!x || !x.year || !x.month) return false;
    return monthEndIso(Number(x.year), Number(x.month)) >= recentCutoffIso();
  }

  function yearsWithOlderItems(items, getYear, isRecent) {
    var seen = {};
    (items || []).forEach(function (it) {
      if (isRecent(it)) return;
      var y = getYear(it);
      if (y) seen[y] = true;
    });
    return Object.keys(seen).map(Number).sort(function (a, b) { return b - a; });
  }

  function queryParam(name) {
    var re = new RegExp("(?:\\?|&)" + name + "=([^&]*)");
    var m = re.exec(location.search || "");
    if (!m) return null;
    try { return decodeURIComponent(m[1].replace(/\+/g, " ")); }
    catch (e) { return m[1]; }
  }

  function queryYear() {
    var raw = queryParam("year");
    if (!raw || !/^\d{4}$/.test(raw)) return null;
    return parseInt(raw, 10);
  }

  function queryCat() {
    var raw = queryParam("cat");
    return raw ? String(raw).toLowerCase() : null;
  }

  function newsYear(n) {
    if (!n || !n.date) return 0;
    var y = parseInt(String(n.date).slice(0, 4), 10);
    return y || 0;
  }

  function svg(ic) {
    return '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ic + "</svg>";
  }

  function data() {
    if (!window.SITE_CONTENT) {
      console.error("SITE_CONTENT がありません。python build_content.py を実行してください。");
      return null;
    }
    return window.SITE_CONTENT;
  }

  function latestNL(D) {
    var list = D.newsletters || [];
    for (var i = 0; i < list.length; i++) if (list[i].latest) return list[i];
    return list[0] || null;
  }
  function latestNewsIdx(D) {
    var news = D.news || [];
    for (var i = 0; i < news.length; i++) if ((news[i].title || "").indexOf("タウンタウン") < 0) return i;
    return 0;
  }
  function nlLabel(n) { return n ? n.month + "月号" : ""; }

  function newsletterHeadlines(item) {
    if (item.headlines && item.headlines.length) return item.headlines;
    var d = item.description || "";
    if (!d) return [];
    return d.split(/\r?\n|\|/).map(function (s) { return s.trim(); }).filter(Boolean);
  }

  function queryId() {
    var m = /(?:\?|&)id=(\d+)/.exec(location.search || "");
    if (m) return parseInt(m[1], 10);
    var h = /^#(\d{4}-\d{2}-\d{2})$/.exec(location.hash || "");
    if (h && window.SITE_CONTENT && window.SITE_CONTENT.news) {
      var news = window.SITE_CONTENT.news;
      for (var i = 0; i < news.length; i++) if (news[i].date === h[1]) return i;
    }
    return null;
  }

  function newsHref(i, year) {
    return "news.html?id=" + i + (year ? "&year=" + year : "");
  }

  function menuBy(v) {
    for (var i = 0; i < MENU.length; i++) if (MENU[i].v === v) return MENU[i];
    return MENU[0];
  }

  function usefulBy(id) {
    for (var i = 0; i < USEFUL.length; i++) if (USEFUL[i].id === id) return USEFUL[i];
    return null;
  }

  function yearCounts(items, getYear) {
    var map = {};
    (items || []).forEach(function (it) {
      var y = getYear(it);
      if (!y) return;
      map[y] = (map[y] || 0) + 1;
    });
    return map;
  }

  function pastYearList(counts, cy) {
    return Object.keys(counts).map(Number).filter(function (y) {
      return y < cy && counts[y] > 0;
    }).sort(function (a, b) { return b - a; });
  }

  function extLink(url) {
    var safe = safeUrl(url);
    if (!safe) return null;
    if (/^https:\/\//i.test(safe)) return { href: safe, ext: true };
    if (/^news\.html/.test(safe)) return { href: "news.html" };
    if (/^useful\.html/.test(safe)) return { href: "useful.html" };
    if (/mailing-list/.test(safe)) return { href: "subscribe.html" };
    if (/^handouts/.test(safe)) return { href: "handouts.html" };
    if (/^newsletters/.test(safe)) return { href: "newsletters.html" };
    if (/^events/.test(safe)) return { href: "events.html" };
    if (/^subscribe/.test(safe)) return { href: "subscribe.html" };
    if (/^index\.html/.test(safe)) return { href: "index.html" };
    var joined = safeUrl(SITE + safe.replace(/^\//, ""));
    return joined ? { href: joined, ext: true } : null;
  }
  function linkLabel(url) {
    if (/drive\.google/.test(url)) return "資料（PDF）を開く";
    return "関連ページを開く";
  }

  function mHeader() {
    return '<a class="hdr only-mobile" href="index.html" aria-label="トップへ戻る"><img src="' + LOGO + '" width="26" height="26" alt=""><span class="t">小室ハイランド自治会</span></a>';
  }
  function mFooter() { return '<div class="ftr only-mobile">小室ハイランド自治会</div>'; }
  function backBtn(href, label, bottom) {
    return '<a class="back only-mobile' + (bottom ? " bottom" : "") + '" href="' + href + '">' + label + "</a>";
  }
  function pcHeader() {
    return '<header class="pch only-pc"><div class="pcw"><a class="brand" href="index.html" aria-label="トップへ戻る"><img src="' + LOGO + '" width="52" height="52" alt=""><span><b>小室ハイランド自治会</b><small>千葉県船橋市小室町</small></span></a></div></header>';
  }
  function pcFooter() {
    return '<footer class="pcf only-pc">小室ハイランド自治会　千葉県船橋市小室町　© 小室ハイランド自治会</footer>';
  }
  function pcBack(href, label) {
    return '<a class="pcback only-pc" href="' + href + '">' + label + "</a>";
  }

  function navRow(opts, bottom, mode) {
    var parentHref = opts && opts.parentHref;
    var parentLabel = opts && opts.parentLabel;
    var multi = !!parentHref;
    var h = '<div class="backs' + (bottom ? " bottom" : "") + (multi ? " backs-multi" : "") + (mode === "pc" ? " backs-pc" : "") + (mode === "mobile" ? " backs-mobile" : "") + '">';
    if (parentHref) {
      if (mode !== "pc") h += backBtn(parentHref, parentLabel, false);
      if (mode !== "mobile") h += pcBack(parentHref, parentLabel);
    }
    if (mode !== "pc") h += backBtn("index.html", "← トップに戻る", false);
    if (mode !== "mobile") h += pcBack("index.html", "← トップに戻る");
    h += "</div>";
    return h;
  }

  function tileHtml(m, nl) {
    var d = m.v === "newsletters" ? "最新 " + nlLabel(nl) : m.d;
    return '<a class="tile" data-go="' + m.v + '" href="' + m.href + '"><span class="ic" aria-hidden="true">' + svg(m.ic) + '</span><span class="n"><span>' + esc(m.n) + '</span></span><span class="d">' + esc(d) + "</span></a>";
  }

  function yearTile(kind, year, count) {
    var meta = YEAR_META[kind];
    var ic = menuBy(kind).ic;
    var label = count + meta.unit;
    return '<a class="ytile" data-tone="' + meta.tone + '" href="' + kind + ".html?year=" + year + '"><span class="ic" aria-hidden="true">' + svg(ic) + '</span><span class="n"><span>' + year + '年</span></span><span class="d">' + esc(label) + '</span><span class="ar" aria-hidden="true">›</span></a>';
  }

  function yearArchiveSection(kind, years, counts) {
    if (!years.length) return "";
    var h = '<h2 class="sub2">' + YEAR_META[kind].past + '</h2><div class="ytilegrid">';
    years.forEach(function (y) { h += yearTile(kind, y, counts[y]); });
    return h + "</div>";
  }

  function emptyThisYear() {
    return '<p class="plead">今年の掲載はまだありません。</p>';
  }

  function emptyRecent(kind) {
    if (kind === "handouts") return '<p class="plead">直近3か月の各種情報・チラシはありません。</p>';
    return '<p class="plead">直近3か月のお知らせはありません。</p>';
  }

  function missingYear() {
    return '<p class="plead">該当する年の情報はありません。</p>';
  }

  function pdfBtn(url, title) {
    var safe = safeUrl(url);
    if (!safe) return "";
    return '<a class="pdfbtn" href="' + esc(safe) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(title) + 'のPDFを開く">PDFを開く ↗</a>';
  }
  function mapBtn(e) {
    var safe = e && safeUrl(e.map_url);
    return safe ? '<a class="pdfbtn" href="' + esc(safe) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(e.title) + 'の地図を見る">地図を見る ↗</a>' : "";
  }
  function pdfCard(url, date, title, sub) {
    return '<div class="item pdfcard"><span class="m">' + (date ? '<span class="d">' + esc(date) + "</span>" : "") + '<span class="t">' + title + "</span>" + (sub ? '<span class="s">' + sub + "</span>" : "") + pdfBtn(url, title) + "</span></div>";
  }

  function homeMobile(D) {
    var news = D.news || [];
    var ni = latestNewsIdx(D);
    var n = news[ni];
    var nl = latestNL(D);
    var h = '<div class="view home only-mobile">' + mHeader();
    h += '<div class="wel"><div class="w">ようこそ、小室ハイランド自治会へ</div><div class="sub">自治会からのお知らせや広報紙をご覧いただけます</div></div>';
    h += '<div class="sec">新着情報</div><div class="news2">';
    if (n) {
      h += '<a class="nc" href="' + newsHref(ni) + '"><span class="m"><span class="d">' + (n.badge ? '<span class="new">' + esc(n.badge) + "</span>" : "") + "お知らせ　" + ymd(n.date) + '</span><span class="t">' + esc(n.title) + '</span></span><span class="ar">›</span></a>';
    }
    if (nl) {
      var nlUrl = safeUrl(nl.url);
      var nlInner = '<span class="m"><span class="d">広報紙　' + esc(nl.year + "/" + pad(nl.month) + "/01") + ' 発行</span><span class="t">' + esc(nl.title) + '</span></span><span class="ar">›</span>';
      h += nlUrl
        ? '<a class="nc" href="' + esc(nlUrl) + '" target="_blank" rel="noopener noreferrer">' + nlInner + "</a>"
        : '<span class="nc">' + nlInner + "</span>";
    }
    h += '</div><div class="sec sec-menu">メニュー</div><div class="grid">';
    MENU.forEach(function (m) { h += tileHtml(m, nl); });
    h += "</div>" + mFooter() + "</div>";
    return h;
  }

  function pcActCard(date, title, sub, action) {
    return '<div class="pccard actcard">' + (date ? '<span class="d">' + esc(date) + "</span>" : "") + '<span class="t">' + title + "</span>" + (sub ? '<span class="s">' + sub + "</span>" : "") + '<span class="btnrow">' + (action || "") + "</span></div>";
  }

  function homePC(D) {
    var nl = latestNL(D);
    var settings = D.settings || {};
    var newsCount = settings.topNewsCount || 10;
    var handoutCount = settings.topHandoutsCount || 10;
    var today = todayIsoTokyo();
    var h = '<div class="only-pc">';
    h += pcHeader();
    h += '<section class="pcwel"><div class="pcw"><div><h1>ようこそ、小室ハイランド自治会へ</h1><p>小室ハイランド自治会からのお知らせや広報紙、地域のお役立ち情報を掲載しています。<br>紙の配布に加え、サイトとメールでも情報をお届けします。</p></div></div></section>';
    h += '<main class="pcmain"><div class="pcw">';
    h += '<div class="pcmenu">';
    MENU.forEach(function (m) { h += tileHtml(m, nl); });
    h += "</div>";
    h += '<section class="pcsec"><div class="sh"><h2>自治会からのお知らせ</h2><a href="news.html">過去のお知らせ一覧 →</a></div><ul class="pcnews">';
    (D.news || []).slice(0, newsCount).forEach(function (n, i) {
      h += '<li><a href="' + newsHref(i) + '"><span class="dt">' + ymd(n.date) + '</span><span class="tt">' + (n.badge ? '<span class="new">' + esc(n.badge) + "</span>" : "") + esc(n.title) + "</span></a></li>";
    });
    h += "</ul></section>";
    h += '<section class="pcsec"><div class="sh"><h2>各種情報</h2><a href="handouts.html">年月別の一覧 →</a></div><div class="pcgrid">';
    (D.handouts || []).slice(0, handoutCount).forEach(function (x) {
      h += pcActCard(x.year + "年" + x.month + "月", esc(x.title), esc(x.description), pdfBtn(x.url, x.title));
    });
    h += "</div></section>";
    h += '<section class="pcsec"><div class="sh"><h2>広報 タウンタウン</h2><a href="newsletters.html">過去の広報紙アーカイブ →</a></div><div class="pcgrid two">';
    if (nl) {
      h += pcActCard("最新号", esc(nl.title), newsletterHeadlines(nl).slice(0, 3).map(esc).join(" ／ "), pdfBtn(nl.url, nl.title));
    }
    h += "</div></section>";
    h += '<section class="pcsec"><div class="sh"><h2>行事予定</h2><a href="events.html">年間の行事予定一覧 →</a></div><div class="pcgrid">';
    var ups = (D.events || []).filter(function (e) {
      var iso = e.year + "-" + pad(e.month) + "-" + pad(e.day || 1);
      return iso >= today;
    });
    if (!ups.length) h += '<p class="plead">予定されている行事はありません。</p>';
    ups.forEach(function (e) {
      h += pcActCard(e.year + "年" + e.month + "月" + e.day + "日（" + wd(e.year, e.month, e.day) + "）", esc(e.title), e.location ? "会場：" + esc(e.location) : "", mapBtn(e));
    });
    h += "</div></section>";
    h += '<section class="pcsec"><div class="sh"><h2>各種リンク</h2></div><div class="pcgrid"><a class="pccard" href="useful.html"><span class="t">生活情報</span><span class="s">船橋市のゴミ・申請など<br>市公式サイトなど、暮らしに役立つリンク集です。</span></a><a class="pccard" href="subscribe.html"><span class="t">新情報メール配信登録</span><span class="s">自治会からのお知らせを、今お使いのメールで受け取れます。</span></a></div></section>';
    h += "</div></main>" + pcFooter() + "</div>";
    return h;
  }

  function itemBtn(href, date, title, sub) {
    return '<a class="item" href="' + href + '"><span class="m">' + (date ? '<span class="d">' + date + "</span>" : "") + '<span class="t">' + title + "</span>" + (sub ? '<span class="s">' + sub + "</span>" : "") + '</span><span class="ar">›</span></a>';
  }

  function newsItemsForYear(D, year) {
    var out = [];
    (D.news || []).forEach(function (n, i) {
      if (newsYear(n) === year) out.push({ n: n, i: i });
    });
    return out;
  }

  function newsRecentItems(D) {
    var out = [];
    (D.news || []).forEach(function (n, i) {
      if (newsIsRecent(n)) out.push({ n: n, i: i });
    });
    return out;
  }

  function newsItemsHtml(items, linkYear) {
    var h = '<div class="list">';
    items.forEach(function (row) {
      var n = row.n;
      h += itemBtn(newsHref(row.i, linkYear), (n.badge ? '<span class="new">' + esc(n.badge) + "</span>" : "") + ymd(n.date), esc(n.title));
    });
    return h + "</div>";
  }

  function newsList(D, year, linkYear) {
    var items = newsItemsForYear(D, year);
    if (!items.length) return missingYear();
    return newsItemsHtml(items, linkYear);
  }

  function newsRecentList(D) {
    var items = newsRecentItems(D);
    if (!items.length) return emptyRecent("news");
    return newsItemsHtml(items);
  }

  function newsDetail(D, i, year) {
    var news = D.news || [];
    var n = news[i];
    if (!n) {
      if (year) return newsList(D, year, year);
      return newsRecentList(D);
    }
    var listYear = year || null;
    var siblings;
    if (listYear) siblings = newsItemsForYear(D, listYear);
    else if (newsIsRecent(n)) siblings = newsRecentItems(D);
    else siblings = newsItemsForYear(D, newsYear(n));
    var pos = -1;
    for (var s = 0; s < siblings.length; s++) if (siblings[s].i === i) pos = s;
    var h = '<article class="detail"><div class="d">' + (n.badge ? '<span class="new">' + esc(n.badge) + "</span>" : "") + ymd(n.date) + "</div><h2>" + esc(n.title) + "</h2>";
    if (n.body) h += "<p>" + esc(n.body) + "</p>";
    var L = extLink(n.link);
    if (L && L.ext) h += '<a class="btn-main" href="' + esc(L.href) + '" target="_blank" rel="noopener noreferrer">' + linkLabel(L.href) + " ↗</a>";
    else if (L && L.href) h += '<a class="btn-sub" href="' + esc(L.href) + '">関連ページを見る ›</a>';
    h += "</article>";
    var listHref = listYear ? "news.html?year=" + listYear : "news.html";
    h += '<div class="nav2">';
    h += pos > 0 ? '<a href="' + newsHref(siblings[pos - 1].i, listYear) + '">‹ 新しいお知らせ</a>' : '<span class="is-disabled">‹ 新しいお知らせ</span>';
    h += '<a href="' + listHref + '">お知らせ一覧</a>';
    h += pos >= 0 && pos < siblings.length - 1 ? '<a href="' + newsHref(siblings[pos + 1].i, listYear) + '">前のお知らせ ›</a>' : '<span class="is-disabled">前のお知らせ ›</span>';
    h += "</div>";
    return h;
  }

  function handoutsForYear(D, year) {
    return (D.handouts || []).filter(function (x) { return Number(x.year) === year; });
  }

  function handoutsHtml(items) {
    var h = '<div class="list">';
    items.forEach(function (x) {
      h += pdfCard(x.url, x.year + "年" + x.month + "月", esc(x.title), esc(x.description));
    });
    return h + "</div>";
  }

  function handoutsList(D, year) {
    var items = handoutsForYear(D, year);
    if (!items.length) return missingYear();
    return handoutsHtml(items);
  }

  function handoutsRecentList(D) {
    var items = (D.handouts || []).filter(handoutIsRecent);
    if (!items.length) return emptyRecent("handouts");
    return handoutsHtml(items);
  }

  function nlCard(x, latest) {
    var h = '<div class="item pdfcard' + (latest ? " latest" : "") + '"><span class="m"><span class="t">' + (latest ? '<span class="tag-l">最新号</span>' : "") + esc(x.title) + "</span>";
    var headlines = newsletterHeadlines(x);
    if (latest && headlines.length) {
      h += '<span class="s">主な記事</span><ul class="hl">';
      headlines.forEach(function (t) { h += "<li>" + esc(t) + "</li>"; });
      h += "</ul>";
    }
    h += pdfBtn(x.url, x.title) + "</span></div>";
    return h;
  }

  function nlRow(x) {
    return '<div class="item pdfcard nlcard"><span class="m"><span class="t">' + esc(x.title) + "</span>" + pdfBtn(x.url, x.title) + "</span></div>";
  }

  function newslettersForYear(D, year) {
    return (D.newsletters || []).filter(function (x) { return Number(x.year) === year; });
  }

  function newslettersHome(D) {
    var cy = currentYear();
    var thisYear = newslettersForYear(D, cy);
    var nl = latestNL(D);
    var h = "";
    if (!thisYear.length) {
      h += emptyThisYear();
    } else {
      var latestThisYear = nl && Number(nl.year) === cy ? nl : thisYear[0];
      h += '<div class="list">' + nlCard(latestThisYear, true) + "</div>";
      var past = thisYear.filter(function (x) { return x !== latestThisYear; });
      if (past.length) {
        h += '<h2 class="sub2">今年のバックナンバー</h2><div class="list">';
        past.forEach(function (x) { h += nlRow(x); });
        h += "</div>";
      }
    }
    var counts = yearCounts(D.newsletters, function (x) { return Number(x.year); });
    h += yearArchiveSection("newsletters", pastYearList(counts, cy), counts);
    return h;
  }

  function newslettersYear(D, year) {
    var items = newslettersForYear(D, year);
    if (!items.length) return missingYear();
    var h = '<div class="list">';
    items.forEach(function (x) { h += nlRow(x); });
    return h + "</div>";
  }

  function eventCard(e, done) {
    var date = e.year + "年" + e.month + "月" + (e.day ? e.day + "日（" + wd(e.year, e.month, e.day) + "）" : "");
    var time = (e.start_time || e.end_time) ? "　" + esc(e.start_time || "") + (e.end_time ? "〜" + esc(e.end_time) : "") : "";
    var sub = (e.location ? "会場：" + esc(e.location) + "<br>" : "") + (e.descriptionLines || []).map(esc).join("<br>");
    var h = '<div class="item" style="align-items:flex-start"><span class="m"><span class="d">' + esc(date) + time + (done ? '<span class="done">終了</span>' : "") + '</span><span class="t">' + esc(e.title) + "</span>" + (sub ? '<span class="s">' + sub + "</span>" : "");
    var mapUrl = safeUrl(e.map_url);
    if (mapUrl) h += '<a class="s" style="display:inline-block;margin-top:4px" href="' + esc(mapUrl) + '" target="_blank" rel="noopener noreferrer">地図を見る ↗</a>';
    h += "</span></div>";
    return h;
  }

  function eventIso(e) {
    return e.year + "-" + pad(e.month) + "-" + pad(e.day || 1);
  }

  function eventIsUpcoming(e) {
    return eventIso(e) >= todayIsoTokyo();
  }

  function eventsUpcoming(D) {
    return (D.events || []).filter(eventIsUpcoming);
  }

  function eventsEnded(D) {
    return (D.events || []).filter(function (e) { return !eventIsUpcoming(e); });
  }

  function eventsEndedForYear(D, year) {
    return eventsEnded(D).filter(function (e) { return Number(e.year) === year; });
  }

  function yearsWithEndedEvents(ended) {
    var counts = yearCounts(ended, function (e) { return Number(e.year); });
    var years = Object.keys(counts).map(Number).filter(function (y) {
      return counts[y] > 0;
    }).sort(function (a, b) { return b - a; });
    return { years: years, counts: counts };
  }

  function eventsUpcomingHtml(list) {
    var h = '<h2 class="sub2">これからの行事</h2>';
    if (!list.length) return h + '<p class="plead">現在、予定されている行事はありません。</p>';
    h += '<div class="list">';
    list.forEach(function (e) { h += eventCard(e, false); });
    return h + "</div>";
  }

  function eventsEndedHtml(list) {
    var h = '<div class="list">';
    list.slice().reverse().forEach(function (e) { h += eventCard(e, true); });
    return h + "</div>";
  }

  function missingEventYear() {
    return '<p class="plead">該当する年の行事はありません。</p>';
  }

  function eventsHome(D) {
    var h = eventsUpcomingHtml(eventsUpcoming(D));
    var archive = yearsWithEndedEvents(eventsEnded(D));
    h += yearArchiveSection("events", archive.years, archive.counts);
    return h;
  }

  function eventsYear(D, year) {
    var items = eventsEndedForYear(D, year);
    if (!items.length) return missingEventYear();
    return eventsEndedHtml(items);
  }

  function usefulTiles() {
    var h = '<div class="ytilegrid utilegrid">';
    USEFUL.forEach(function (g) {
      h += '<a class="ytile utile" data-tone="orange" href="useful.html?cat=' + g.id + '"><span class="ic" aria-hidden="true">' + svg(g.ic) + '</span><span class="n"><span>' + esc(g.name) + '</span></span><span class="d">' + g.items.length + '件</span><span class="ar" aria-hidden="true">›</span></a>';
    });
    return h + "</div>";
  }

  function usefulCategory(g) {
    var h = '<div class="list">';
    g.items.forEach(function (it) {
      var usefulUrl = safeUrl(it.url);
      if (!usefulUrl) return;
      h += '<a class="item extcard" href="' + esc(usefulUrl) + '" target="_blank" rel="noopener noreferrer"><span class="m"><span class="t"><span class="tt">' + esc(it.title) + '</span><span class="ext">市公式 ↗</span></span>' + (it.desc ? '<span class="s">' + esc(it.desc) + "</span>" : "") + "</span></a>";
    });
    h += "</div>";
    h += '<p class="proto-note">リンク先は船橋市公式サイトです。市サイトの改修でアドレスが変わることがあります。開けない場合は船橋市トップからお探しください。</p>';
    return h;
  }

  function subscribeBody() {
    var S = SUBSCRIBE;
    var h = '<div class="box"><p>' + S.intro + "</p></div>";
    h += '<h2 class="sub2">登録のしかた</h2><div class="box"><p>' + S.how + "</p>";
    h += '<a class="btn-main" href="' + esc(safeUrl(S.mailtoSub, { mailto: true })) + '">登録メールを送る</a>';
    h += '<div class="addr"><small>ボタンでメールアプリが開かないときは、このアドレスに、件名も本文も空のままメールを送ってください。</small>' + esc(S.addrSub) + "</div></div>";
    h += '<h2 class="sub2">送信したあとの手順</h2><div class="box"><p>メール送信サービス（Google グループというサービスを利用しています）から、確認のメールが届きます。</p>';
    h += '<p class="warn">ここが大切です<br>確認メールの「このグループに参加」は押さないでください。そのメールに、そのまま返信すると登録できます。</p>';
    h += "<p>その確認メールに<strong>そのまま返信</strong>してください。件名も本文も変えなくて大丈夫です。返信すれば登録は完了です。あらためて完了メールは届きません。</p>";
    h += "<p>携帯電話会社のメールアドレス（docomo / au / SoftBank など）の場合は、googlegroups.com からのメールを受け取れるように、受信許可に追加してください。確認メールが来ないときは、迷惑メールフォルダを見てください。</p></div>";
    h += '<h2 class="sub2">登録を解除したいとき</h2><div class="box"><p>広報メールを止めるときは、下のボタンを押してください。件名も本文も空のままで送信すると、登録を解除できます。</p>';
    h += '<a class="btn-sub" href="' + esc(safeUrl(S.mailtoUnsub, { mailto: true })) + '">登録解除のメールを送る</a>';
    h += '<div class="addr"><small>登録解除用のメールアドレス</small>' + esc(S.addrUnsub) + "</div></div>";
    return h;
  }

  function pageShell(title, lead, body, opts) {
    var h = pcHeader();
    h += '<div class="subtop only-mobile' + (opts && opts.parentHref ? " subtop-multi" : "") + '">' + mHeader() + navRow(opts, false, "mobile") + "</div>";
    h += '<div class="page-sub">';
    h += navRow(opts, false, "pc");
    h += '<h1 class="ptitle">' + esc(title) + "</h1>" + (lead ? '<p class="plead">' + lead + "</p>" : "");
    h += body;
    h += navRow(opts, true);
    h += "</div>";
    h += mFooter() + pcFooter();
    return h;
  }

  function yearChildOpts(kind) {
    return { parentHref: kind + ".html", parentLabel: YEAR_META[kind].back };
  }

  function renderNews(D) {
    var id = queryId();
    var year = queryYear();
    if (id != null) {
      var n = (D.news || [])[id];
      var detailYear = year;
      if (detailYear && n && newsYear(n) !== detailYear) detailYear = null;
      var opts = null;
      if (detailYear) {
        opts = { parentHref: "news.html?year=" + detailYear, parentLabel: "← お知らせ（" + detailYear + "年）に戻る" };
      }
      return pageShell("お知らせ", "", newsDetail(D, id, detailYear), opts);
    }
    if (year != null) {
      var items = newsItemsForYear(D, year);
      var body = items.length ? newsList(D, year, year) : missingYear();
      return pageShell("お知らせ（" + year + "年）", items.length ? "見出しを押すと、くわしい内容が開きます。" : "", body, yearChildOpts("news"));
    }
    var counts = yearCounts(D.news, newsYear);
    var archiveYears = yearsWithOlderItems(D.news, newsYear, newsIsRecent);
    var bodyHome = newsRecentList(D) + yearArchiveSection("news", archiveYears, counts);
    return pageShell("お知らせ", "見出しを押すと、くわしい内容が開きます。", bodyHome);
  }

  function renderHandouts(D) {
    var year = queryYear();
    if (year != null) {
      var items = handoutsForYear(D, year);
      var body = items.length ? handoutsList(D, year) : missingYear();
      return pageShell("各種情報・チラシ（" + year + "年）", items.length ? "「PDFを開く」ボタンを押すと、PDFが新しい画面で開きます。" : "", body, yearChildOpts("handouts"));
    }
    var counts = yearCounts(D.handouts, function (x) { return Number(x.year); });
    var archiveYears = yearsWithOlderItems(D.handouts, function (x) { return Number(x.year); }, handoutIsRecent);
    var bodyHome = handoutsRecentList(D) + yearArchiveSection("handouts", archiveYears, counts);
    return pageShell("各種情報・チラシ", "「PDFを開く」ボタンを押すと、PDFが新しい画面で開きます。", bodyHome);
  }

  function renderNewsletters(D) {
    var year = queryYear();
    if (year != null) {
      var items = newslettersForYear(D, year);
      var body = items.length ? newslettersYear(D, year) : missingYear();
      return pageShell("広報 タウンタウン（" + year + "年）", items.length ? "「PDFを開く」ボタンを押すと、PDFが新しい画面で開きます。" : "", body, yearChildOpts("newsletters"));
    }
    return pageShell("広報 タウンタウン", "「PDFを開く」ボタンを押すと、PDFが新しい画面で開きます。", newslettersHome(D));
  }

  function renderEvents(D) {
    var year = queryYear();
    if (year != null) {
      var items = eventsEndedForYear(D, year);
      var body = items.length ? eventsYear(D, year) : missingEventYear();
      return pageShell("行事予定（" + year + "年）", "", body, yearChildOpts("events"));
    }
    return pageShell("行事予定", "", eventsHome(D));
  }

  function renderUseful() {
    var cat = queryCat();
    var g = cat ? usefulBy(cat) : null;
    if (g) {
      return pageShell(g.name, "押すと外部サイトが開きます。", usefulCategory(g), { parentHref: "useful.html", parentLabel: "← 生活情報に戻る" });
    }
    return pageShell("生活情報", "知りたい項目を選んでください。", usefulTiles());
  }

  function render() {
    var D = data();
    if (!D) {
      app.innerHTML = '<p class="loading">内容を読み込めませんでした。</p>';
      return;
    }
    var html = "";
    if (PAGE === "home") {
      html = homeMobile(D) + homePC(D);
    } else if (PAGE === "news") {
      html = renderNews(D);
    } else if (PAGE === "handouts") {
      html = renderHandouts(D);
    } else if (PAGE === "newsletters") {
      html = renderNewsletters(D);
    } else if (PAGE === "events") {
      html = renderEvents(D);
    } else if (PAGE === "useful") {
      html = renderUseful();
    } else if (PAGE === "subscribe") {
      html = pageShell("新情報メール配信登録", "", subscribeBody());
    } else {
      html = homeMobile(D) + homePC(D);
    }
    app.innerHTML = html;
    decorate();
    fitTiles();
    fitHome();
  }

  function fitTiles() {
    var tiles = app.querySelectorAll(".tile .n, .ytile .n");
    for (var i = 0; i < tiles.length; i++) {
      var n = tiles[i], s = n.firstChild;
      if (!s) continue;
      s.style.fontSize = "";
      var guard = 0;
      while (s.offsetWidth > n.clientWidth && guard < 30) {
        var fs = parseFloat(getComputedStyle(s).fontSize);
        s.style.fontSize = (fs - 0.5) + "px";
        guard++;
      }
    }
  }

  function isMobile() {
    return window.matchMedia("(max-width: 699px)").matches;
  }

  function isShortNarrow() {
    return window.matchMedia("(max-width: 480px) and (max-height: 640px)").matches;
  }

  function resetHomeFit() {
    var tiles = app.querySelectorAll(".home .tile");
    for (var i = 0; i < tiles.length; i++) {
      tiles[i].style.minHeight = "";
      var sv = tiles[i].querySelector("svg");
      if (sv) { sv.style.width = ""; sv.style.height = ""; }
    }
  }

  function fitHome() {
    if (!isMobile() || PAGE !== "home") return;
    var home = app.querySelector(".home");
    if (!home) return;
    home.style.minHeight = "";
    resetHomeFit();
    var tiles = app.querySelectorAll(".home .tile");
    if (!tiles.length) return;
    /* 狭い低い画面では6ボタンを新着より上に置くので、新着まで1画面に収めようとして縮小しない */
    if (isShortNarrow()) return;
    var last = tiles[tiles.length - 1];
    for (var k = 0; k < 6 && last.getBoundingClientRect().bottom > window.innerHeight - 20; k++) {
      for (var i = 0; i < tiles.length; i++) {
        var mh = parseFloat(getComputedStyle(tiles[i]).minHeight);
        tiles[i].style.minHeight = Math.max(88, mh - 8) + "px";
        var sv = tiles[i].querySelector("svg");
        if (sv && k > 1) { sv.style.width = "26px"; sv.style.height = "26px"; }
      }
    }
  }

  var RIP = ".tile,.ytile,.nc,a.item,.back,.pcback,.more,.btn-main,.btn-sub,.nav2 a,.pcnews a,.pccard,.pcsec .sh a,.pdfbtn";
  function decorate() {
    var els = app.querySelectorAll(RIP);
    for (var j = 0; j < els.length; j++) els[j].classList.add("rip");
  }
  function ripple(ev) {
    var t = ev.target.closest ? ev.target.closest(".rip") : null;
    if (!t || t.disabled) return;
    var r = t.getBoundingClientRect();
    var x = ev.clientX, y = ev.clientY;
    if (!x && !y) { x = r.left + r.width / 2; y = r.top + r.height / 2; }
    var dx = Math.max(x - r.left, r.right - x), dy = Math.max(y - r.top, r.bottom - y);
    var rad = Math.sqrt(dx * dx + dy * dy);
    var s = document.createElement("span");
    s.className = "ripple";
    s.style.width = s.style.height = (rad * 2) + "px";
    s.style.left = (x - r.left - rad) + "px";
    s.style.top = (y - r.top - rad) + "px";
    t.appendChild(s);
    setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 650);
  }

  document.addEventListener("pointerdown", ripple, true);
  window.addEventListener("resize", function () { fitTiles(); fitHome(); });
  window.addEventListener("hashchange", function () { if (PAGE === "news") render(); });

  render();

  if ("serviceWorker" in navigator) {
    var host = location.hostname;
    var local = host === "localhost" || host === "127.0.0.1";
    if (location.protocol === "https:" || local) {
      navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(function () {});
    }
  }
})();
