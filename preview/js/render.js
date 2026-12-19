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
  var pastOpen = false;

  var USEFUL = [
    { name: "ごみ・資源", items: [
      { url: "https://www.city.funabashi.lg.jp/kurashi/gomi/index.html", title: "船橋市 ごみ・リサイクル（総合）", desc: "市公式 · 分別・収集の案内一覧" },
      { url: "https://www.city.funabashi.lg.jp/kurashi/gomi/001/index.html", title: "家庭ごみの出し方・収集日", desc: "市公式 · 収集日・出し方の記事一覧" },
      { url: "https://www.city.funabashi.lg.jp/kurashi/gomi/001/syuusyuubi.html", title: "家庭ごみの収集日", desc: "市公式 · 収集日の案内" },
      { url: "https://www.city.funabashi.lg.jp/kurashi/gomi/001/p001523.html", title: "地域別収集日一覧", desc: "市公式 · 町名から収集日を確認" },
      { url: "https://www.city.funabashi.lg.jp/kurashi/gomi/001/bunnbetu.html", title: "家庭ごみの分別", desc: "市公式 · 分別の基本・アプリ案内" },
      { url: "https://www.city.funabashi.lg.jp/kurashi/gomi/001/dasikata.html", title: "家庭ごみの出し方", desc: "市公式 · 可燃・不燃・資源など" },
      { url: "https://www.city.funabashi.lg.jp/kurashi/gomi/001/5353.html", title: "50音別ごみ分別一覧表", desc: "市公式 · 品目から分別を調べる" }
    ]},
    { name: "各種申請・手続き", items: [
      { url: "https://www.city.funabashi.lg.jp/", title: "船橋市 公式ホームページ", desc: "市トップ" },
      { url: "https://www.city.funabashi.lg.jp/kurashi/index.html", title: "暮らし・手続き", desc: "市公式 · 住民票・戸籍・各種手続き" },
      { url: "https://www.city.funabashi.lg.jp/kurashi/online/index.html", title: "オンライン申請・届出サービス", desc: "市公式 · 電子申請の入口" },
      { url: "https://www.city.funabashi.lg.jp/kurashi/online/p077332.html", title: "船橋市のオンライン申請（スマート申請）", desc: "市公式 · 申請サービスの案内" }
    ]},
    { name: "防災・安全", items: [
      { url: "https://www.city.funabashi.lg.jp/bousai/index.html", title: "船橋市防災ポータルサイト", desc: "市公式 · 防災情報の総合入口" },
      { url: "https://www.city.funabashi.lg.jp/bousai/hazardmap/index.html", title: "船橋市ハザードマップ", desc: "市公式 · 洪水・地震・津波など" },
      { url: "https://www.city.funabashi.lg.jp/bousai/map/index.html", title: "各種防災マップ", desc: "市公式 · マップ・避難関連情報" },
      { url: "https://www.city.funabashi.lg.jp/bousai/map/p009037.html", title: "ハザードマップの閲覧方法", desc: "市公式 · 使い方の説明" }
    ]},
    { name: "健康・福祉・子育て", items: [
      { url: "https://www.city.funabashi.lg.jp/kenkou/index.html", title: "健康・福祉・衛生", desc: "市公式 · 健康・医療・衛生の総合" },
      { url: "https://www.city.funabashi.lg.jp/kenkou/fukushi/index.html", title: "福祉", desc: "市公式 · 福祉制度・支援" },
      { url: "https://www.city.funabashi.lg.jp/kenkou/kaigo/index.html", title: "介護保険", desc: "市公式 · 介護の手続き・サービス" },
      { url: "https://www.city.funabashi.lg.jp/kodomo/index.html", title: "子ども・子育て", desc: "市公式 · 子育て支援の総合" },
      { url: "https://www.city.funabashi.lg.jp/kodomo/hoiku/index.html", title: "保育・幼稚園など", desc: "市公式 · 保育施設の案内" }
    ]},
    { name: "その他", items: [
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

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function pad(n) { n = Number(n); return (n < 10 ? "0" : "") + n; }
  function ymd(d) {
    if (!d || d.length < 10) return esc(d);
    return d.slice(0, 4) + "/" + d.slice(5, 7) + "/" + d.slice(8, 10);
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

  function newsHref(i) { return "news.html?id=" + i; }

  function extLink(url) {
    if (!url) return null;
    if (/^https?:/i.test(url)) return { href: url, ext: true };
    if (/^news\.html/.test(url)) return { href: "news.html" };
    if (/^useful\.html/.test(url)) return { href: "useful.html" };
    if (/mailing-list/.test(url)) return { href: "subscribe.html" };
    if (/^handouts/.test(url)) return { href: "handouts.html" };
    if (/^newsletters/.test(url)) return { href: "newsletters.html" };
    if (/^events/.test(url)) return { href: "events.html" };
    if (/^subscribe/.test(url)) return { href: "subscribe.html" };
    if (/^index\.html/.test(url)) return { href: "index.html" };
    return { href: SITE + url, ext: true };
  }
  function linkLabel(url) {
    if (/drive\.google/.test(url)) return "資料（PDF）を開く";
    return "関連ページを開く";
  }

  function mHeader() {
    return '<a class="hdr only-mobile" href="index.html" aria-label="トップへ戻る"><img src="' + LOGO + '" width="26" height="26" alt=""><span class="t">小室ハイランド自治会</span></a>';
  }
  function mFooter() { return '<div class="ftr only-mobile">小室ハイランド自治会</div>'; }
  function backBtn(bottom) {
    return '<a class="back only-mobile' + (bottom ? " bottom" : "") + '" href="index.html">← トップに戻る</a>';
  }
  function pcHeader() {
    return '<header class="pch only-pc"><div class="pcw"><a class="brand" href="index.html" aria-label="トップへ戻る"><img src="' + LOGO + '" width="52" height="52" alt=""><span><b>小室ハイランド自治会</b><small>千葉県船橋市小室町</small></span></a></div></header>';
  }
  function pcFooter() {
    return '<footer class="pcf only-pc">小室ハイランド自治会　千葉県船橋市小室町　© 小室ハイランド自治会</footer>';
  }
  function pcBack() {
    return '<a class="pcback only-pc" href="index.html">← トップに戻る</a>';
  }

  function tileHtml(m, nl) {
    var d = m.v === "newsletters" ? "最新 " + nlLabel(nl) : m.d;
    return '<a class="tile" data-go="' + m.v + '" href="' + m.href + '"><span class="ic" aria-hidden="true">' + svg(m.ic) + '</span><span class="n"><span>' + esc(m.n) + '</span></span><span class="d">' + esc(d) + "</span></a>";
  }

  function pdfBtn(url, title) {
    return '<a class="pdfbtn" href="' + esc(url) + '" target="_blank" rel="noopener" aria-label="' + esc(title) + 'のPDFを開く">PDFを開く ↗</a>';
  }
  function mapBtn(e) {
    return e.map_url ? '<a class="pdfbtn" href="' + esc(e.map_url) + '" target="_blank" rel="noopener" aria-label="' + esc(e.title) + 'の地図を見る">地図を見る ↗</a>' : "";
  }
  function pdfCard(url, date, title, sub) {
    return '<div class="item pdfcard"><span class="m">' + (date ? '<span class="d">' + date + "</span>" : "") + '<span class="t">' + title + "</span>" + (sub ? '<span class="s">' + sub + "</span>" : "") + pdfBtn(url, title) + "</span></div>";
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
      h += '<a class="nc" href="' + esc(nl.url) + '" target="_blank" rel="noopener"><span class="m"><span class="d">広報紙　' + nl.year + "/" + pad(nl.month) + '/01 発行</span><span class="t">' + esc(nl.title) + '</span></span><span class="ar">›</span></a>';
    }
    h += '</div><div class="grid">';
    MENU.forEach(function (m) { h += tileHtml(m, nl); });
    h += "</div>" + mFooter() + "</div>";
    return h;
  }

  function pcActCard(date, title, sub, action) {
    return '<div class="pccard actcard">' + (date ? '<span class="d">' + date + "</span>" : "") + '<span class="t">' + title + "</span>" + (sub ? '<span class="s">' + sub + "</span>" : "") + '<span class="btnrow">' + (action || "") + "</span></div>";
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

  function newsList(D) {
    var h = '<div class="list">';
    (D.news || []).forEach(function (n, i) {
      h += itemBtn(newsHref(i), (n.badge ? '<span class="new">' + esc(n.badge) + "</span>" : "") + ymd(n.date), esc(n.title));
    });
    return h + "</div>";
  }

  function newsDetail(D, i) {
    var news = D.news || [];
    var n = news[i];
    if (!n) return newsList(D);
    var h = '<article class="detail"><div class="d">' + (n.badge ? '<span class="new">' + esc(n.badge) + "</span>" : "") + ymd(n.date) + "</div><h2>" + esc(n.title) + "</h2>";
    if (n.body) h += "<p>" + esc(n.body) + "</p>";
    var L = extLink(n.link);
    if (L && L.ext) h += '<a class="btn-main" href="' + esc(L.href) + '" target="_blank" rel="noopener">' + linkLabel(L.href) + " ↗</a>";
    else if (L && L.href) h += '<a class="btn-sub" href="' + esc(L.href) + '">関連ページを見る ›</a>';
    h += "</article>";
    h += '<div class="nav2">';
    h += i > 0 ? '<a href="' + newsHref(i - 1) + '">‹ 新しいお知らせ</a>' : '<span class="is-disabled">‹ 新しいお知らせ</span>';
    h += '<a href="news.html">お知らせ一覧</a>';
    h += i < news.length - 1 ? '<a href="' + newsHref(i + 1) + '">前のお知らせ ›</a>' : '<span class="is-disabled">前のお知らせ ›</span>';
    h += "</div>";
    return h;
  }

  function handoutsList(D) {
    var h = '<div class="list">';
    (D.handouts || []).forEach(function (x) {
      h += pdfCard(x.url, x.year + "年" + x.month + "月", esc(x.title), esc(x.description));
    });
    return h + "</div>";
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

  function newslettersList(D) {
    var nl = latestNL(D);
    if (!nl) return '<p class="plead">広報紙はまだありません。</p>';
    var h = '<div class="list">' + nlCard(nl, true) + "</div>";
    var past = (D.newsletters || []).filter(function (x) { return x !== nl; });
    h += '<div class="list" style="margin-top:8px"><button type="button" class="more" data-act="past" aria-expanded="' + (pastOpen ? "true" : "false") + '">過去の号を見る（' + past.length + "件） ▼</button></div>";
    if (pastOpen) {
      var year = null;
      past.forEach(function (x) {
        if (x.year !== year) {
          if (year !== null) h += "</div>";
          year = x.year;
          h += '<h2 class="sub2">' + year + '年</h2><div class="list">';
        }
        h += '<div class="item pdfrow"><span class="m"><span class="t">' + esc(x.title) + "</span></span>" + pdfBtn(x.url, x.title) + "</div>";
      });
      if (year !== null) h += "</div>";
    }
    return h;
  }

  function eventsList(D) {
    var today = todayIsoTokyo();
    var up = [], past = [];
    (D.events || []).forEach(function (e) {
      var iso = e.year + "-" + pad(e.month) + "-" + pad(e.day || 1);
      (iso >= today ? up : past).push(e);
    });
    function card(e, done) {
      var date = e.year + "年" + e.month + "月" + (e.day ? e.day + "日（" + wd(e.year, e.month, e.day) + "）" : "");
      var time = (e.start_time || e.end_time) ? "　" + (e.start_time || "") + (e.end_time ? "〜" + e.end_time : "") : "";
      var sub = (e.location ? "会場：" + esc(e.location) + "<br>" : "") + (e.descriptionLines || []).map(esc).join("<br>");
      var h = '<div class="item" style="align-items:flex-start"><span class="m"><span class="d">' + date + time + (done ? '<span class="done">終了</span>' : "") + '</span><span class="t">' + esc(e.title) + "</span>" + (sub ? '<span class="s">' + sub + "</span>" : "");
      if (e.map_url) h += '<a class="s" style="display:inline-block;margin-top:4px" href="' + esc(e.map_url) + '" target="_blank" rel="noopener">地図を見る ↗</a>';
      h += "</span></div>";
      return h;
    }
    var h = '<h2 class="sub2">これからの行事</h2><div class="list">';
    h += up.length ? up.map(function (e) { return card(e, false); }).join("") : '<p class="plead">予定されている行事はありません。</p>';
    h += "</div>";
    if (past.length) {
      h += '<h2 class="sub2">終わった行事</h2><div class="list">' + past.slice().reverse().map(function (e) { return card(e, true); }).join("") + "</div>";
    }
    return h;
  }

  function usefulList() {
    var h = "";
    USEFUL.forEach(function (g) {
      h += '<h2 class="sub2">' + esc(g.name) + '</h2><div class="list">';
      g.items.forEach(function (it) {
        h += '<a class="item extcard" href="' + esc(it.url) + '" target="_blank" rel="noopener"><span class="m"><span class="t"><span class="tt">' + esc(it.title) + '</span><span class="ext">市公式 ↗</span></span>' + (it.desc ? '<span class="s">' + esc(it.desc) + "</span>" : "") + "</span></a>";
      });
      h += "</div>";
    });
    h += '<p class="proto-note">リンク先は船橋市公式サイトです。市サイトの改修でアドレスが変わることがあります。開けない場合は船橋市トップからお探しください。</p>';
    return h;
  }

  function subscribeBody() {
    var S = SUBSCRIBE;
    var h = '<div class="box"><p>' + S.intro + "</p></div>";
    h += '<h2 class="sub2">登録のしかた</h2><div class="box"><p>' + S.how + "</p>";
    h += '<a class="btn-main" href="' + S.mailtoSub + '">登録メールを送る</a>';
    h += '<div class="addr"><small>ボタンでメールアプリが開かないときは、このアドレスに、件名も本文も空のままメールを送ってください。</small>' + esc(S.addrSub) + "</div></div>";
    h += '<h2 class="sub2">送信したあとの手順</h2><div class="box"><p>メール送信サービス（Google グループというサービスを利用しています）から、確認のメールが届きます。</p>';
    h += '<p class="warn">ここが大切です<br>確認メールの「このグループに参加」は押さないでください。そのメールに、そのまま返信すると登録できます。</p>';
    h += "<p>その確認メールに<strong>そのまま返信</strong>してください。件名も本文も変えなくて大丈夫です。返信すれば登録は完了です。あらためて完了メールは届きません。</p>";
    h += "<p>携帯電話会社のメールアドレス（docomo / au / SoftBank など）の場合は、googlegroups.com からのメールを受け取れるように、受信許可に追加してください。確認メールが来ないときは、迷惑メールフォルダを見てください。</p></div>";
    h += '<h2 class="sub2">登録を解除したいとき</h2><div class="box"><p>広報メールを止めるときは、下のボタンを押してください。件名も本文も空のままで送信すると、登録を解除できます。</p>';
    h += '<a class="btn-sub" href="' + S.mailtoUnsub + '">登録解除のメールを送る</a>';
    h += '<div class="addr"><small>登録解除用のメールアドレス</small>' + esc(S.addrUnsub) + "</div></div>";
    return h;
  }

  function pageShell(title, lead, body) {
    var h = mHeader() + pcHeader();
    h += '<div class="page-sub">';
    h += backBtn(false) + pcBack();
    h += '<h1 class="ptitle">' + esc(title) + "</h1>" + (lead ? '<p class="plead">' + lead + "</p>" : "");
    h += body;
    h += backBtn(true) + '<div class="pcback-wrap only-pc">' + pcBack() + "</div>";
    h += "</div>";
    h += mFooter() + pcFooter();
    return h;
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
      var id = queryId();
      if (id != null) html = pageShell("お知らせ", "", newsDetail(D, id));
      else html = pageShell("お知らせ", "見出しを押すと、くわしい内容が開きます。", newsList(D));
    } else if (PAGE === "handouts") {
      html = pageShell("各種情報・チラシ", "「PDFを開く」ボタンを押すと、PDFが新しい画面で開きます。", handoutsList(D));
    } else if (PAGE === "newsletters") {
      html = pageShell("広報 タウンタウン", "「PDFを開く」ボタンを押すと、PDFが新しい画面で開きます。", newslettersList(D));
    } else if (PAGE === "events") {
      html = pageShell("行事予定", "", eventsList(D));
    } else if (PAGE === "useful") {
      html = pageShell("生活情報", "船橋市公式サイトなど、暮らしに役立つ情報へのリンク集です。押すと外部サイトが開きます。", usefulList());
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
    var tiles = app.querySelectorAll(".tile .n");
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

  function fitHome() {
    if (!isMobile() || PAGE !== "home") return;
    var home = app.querySelector(".home");
    if (!home) return;
    home.style.minHeight = "";
    var tiles = app.querySelectorAll(".home .tile");
    for (var k = 0; k < 6 && document.documentElement.scrollHeight > window.innerHeight + 1; k++) {
      for (var i = 0; i < tiles.length; i++) {
        var mh = parseFloat(getComputedStyle(tiles[i]).minHeight);
        tiles[i].style.minHeight = Math.max(64, mh - 8) + "px";
        var sv = tiles[i].querySelector("svg");
        if (sv && k > 1) { sv.style.width = "26px"; sv.style.height = "26px"; }
      }
    }
  }

  var RIP = ".tile,.nc,a.item,.back,.pcback,.more,.btn-main,.btn-sub,.nav2 a,.pcnews a,.pccard,.pcsec .sh a,.pdfbtn";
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

  document.addEventListener("click", function (ev) {
    var t = ev.target.closest ? ev.target.closest("[data-act]") : null;
    if (!t) return;
    if (t.getAttribute("data-act") === "past") {
      pastOpen = true;
      render();
    }
  });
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
