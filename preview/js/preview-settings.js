/**
 * 確認用（/preview/）だけの設定。
 * 内容はルートの js/content-data.js（data/*.csv から GitHub Actions が生成）をそのまま使い、
 * トップの表示件数などだけをここで上書きする。CSV を直せば、公開中のサイトと確認用の両方に反映される。
 */
(function () {
  "use strict";
  var data = window.SITE_CONTENT;
  if (!data) return;
  data.settings = data.settings || {};
  if (typeof data.settings.topNewsCount !== "number") data.settings.topNewsCount = 10;
  if (typeof data.settings.topHandoutsCount !== "number") data.settings.topHandoutsCount = 10;
})();
