/* Local private-test bridge. No visitor data is transmitted from the portfolio. */
(() => {
  'use strict';
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  if (!local || !['http:', 'https:'].includes(location.protocol) || new URLSearchParams(location.search).get('preview') !== 'local') return;
  const panel = document.getElementById('contact-bridge');
  const status = document.getElementById('bridge-status');
  const link = document.getElementById('bridge-link');
  if (!panel || !status || !link) return;
  panel.hidden = false;
  function valid(value) {
    if (typeof value !== 'string') return null;
    try {
      const url = new URL(value);
      if (url.origin !== 'https://script.google.com' || url.username || url.password || url.search || url.hash || !/^\/macros\/s\/[A-Za-z0-9_-]+\/dev$/.test(url.pathname)) return null;
      return url.href;
    } catch { return null; }
  }
  (async () => {
    try {
      const response = await fetch(new URL('../local-preview/contact.json', location.href), {cache:'no-store', credentials:'same-origin', redirect:'error'});
      if (!response.ok) throw new Error('missing config');
      const config = await response.json();
      const url = valid(config && config.testUrl);
      if (!url) throw new Error('invalid config');
      link.href = url;
      link.hidden = false;
      status.textContent = '本機測試連結已設定。是否開放收件，由 Apps Script 控制。';
    } catch {
      link.removeAttribute('href');
      link.hidden = true;
      status.textContent = '尚未設定有效的私人 /dev 測試網址。原本的本機草稿仍可使用。';
    }
  })();
})();
