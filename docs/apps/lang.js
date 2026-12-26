// ブラウザの言語設定に合わせて、日本語（./）と英語（en.html）のページを切り替える。
// ?lang= があるとき（利用者が言語リンクで選んだとき）と、検索エンジンや SNS の巡回では切り替えない。
(function () {
  if (/bot|crawl|spider|slurp|facebookexternalhit|lighthouse/i.test(navigator.userAgent)) return;
  if (new URLSearchParams(location.search).has('lang')) return;
  var first = (navigator.languages && navigator.languages[0]) || navigator.language || '';
  if (!first) return;
  var want = /^ja\b/i.test(first) ? 'ja' : 'en';
  if (document.documentElement.lang === want) return;
  location.replace((want === 'ja' ? './' : './en.html') + location.search + location.hash);
})();
