/* Info navigation and local-only, unsent contact draft. No network or persistence. */
(() => {
  'use strict';
  const isLocal = ['localhost','127.0.0.1','[::1]'].includes(location.hostname);
  if (isLocal && new URLSearchParams(location.search).get('preview') === 'local') {
    document.querySelectorAll('a[data-preview-link]').forEach(link => {
      const url = new URL(link.href);
      if (url.origin !== location.origin) return;
      url.searchParams.set('preview','local'); link.href = url.href;
    });
  }
  const form = document.querySelector('#contact-form');
  if (!form || !isLocal) return;
  const get = id => document.getElementById(id);
  const status = get('contact-status');
  const area = get('draft-area');
  const draft = get('contact-draft');
  function clearDraft() { draft.value = ''; area.hidden = true; status.textContent = ''; }
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    draft.value = ['LULUBEN — Contact draft', `Name: ${get('contact-name').value.trim()}`, `Email: ${get('contact-email').value.trim() || '—'}`, `Project: ${get('contact-type').value}`, '', get('contact-message').value.trim()].join('\n');
    area.hidden = false;
    status.textContent = '草稿已產生，尚未傳送或儲存。';
  });
  form.addEventListener('input', event => { if (event.target !== draft) clearDraft(); });
  form.addEventListener('reset', clearDraft);
  get('copy-draft').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(draft.value); status.textContent = '草稿已複製至剪貼簿，尚未傳送。'; }
    catch { draft.focus(); draft.select(); status.textContent = '請按 Ctrl+C 或使用系統複製功能。'; }
  });
  get('contact-unavailable').hidden = true; form.hidden = false;
})();
