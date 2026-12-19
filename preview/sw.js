/**
 * 確認用（/preview/）の Service Worker。
 * Android Chrome のホーム画面追加条件を満たすための最小実装。
 * お知らせや広報紙を更新したあとに古い画面が残らないよう、
 * HTML や content-data.js はキャッシュしない。通信はそのまま通し、
 * 通信できないときだけ短い案内を返す。
 */
"use strict";

self.addEventListener("install", function (event) {
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        return caches.delete(key);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function (event) {
  event.respondWith(
    fetch(event.request).catch(function () {
      return new Response("通信できませんでした。電波の届く場所でもう一度開いてください。", {
        status: 503,
        statusText: "Service Unavailable",
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    })
  );
});
