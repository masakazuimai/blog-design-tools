(() => {
  const mount = document.getElementById('cq-bet-theme');
  if (!mount || mount.childElementCount) return;
  const { tool, accent = '#2563eb', radius = '12px' } = mount.dataset;

  const store = {
    get(key) { try { return localStorage.getItem('cqBetTheme:' + key); } catch { return null; } },
    set(key) { try { localStorage.setItem('cqBetTheme:' + key, '1'); } catch {} },
  };
  const post = (path, body) =>
    fetch('/api/bet/' + path, { method: 'POST', keepalive: true, headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  const count = (event) => {
    if (store.get(event)) return;
    store.set(event);
    post('event', { e: event, tool }).catch(() => {});
  };

  const style = document.createElement('style');
  style.textContent = `
.cq-bet{box-sizing:border-box;width:min(1100px,calc(100% - 32px));margin:32px auto;padding:20px 24px;background:#fff;color:#1e293b;border:1px solid #e2e8f0;border-radius:var(--cq-bet-radius);font-family:inherit;font-size:16px;line-height:1.7;text-align:left}
.cq-bet *{box-sizing:border-box}
.cq-bet [hidden]{display:none!important}
.cq-bet p{margin:0 0 12px;font-size:16px;color:#1e293b}
.cq-bet .cq-bet-lead{font-weight:700}
.cq-bet button{min-height:44px;padding:10px 20px;border:0;border-radius:8px;background:var(--cq-bet-accent);color:#fff;font-family:inherit;font-size:16px;font-weight:700;line-height:1.4;cursor:pointer}
.cq-bet button:disabled{opacity:.6;cursor:default}
.cq-bet form{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}
.cq-bet input[type=email]{flex:1 1 240px;min-width:0;min-height:44px;padding:10px 12px;border:1px solid #94a3b8;border-radius:8px;background:#fff;color:#1e293b;text-align:left;font-family:inherit;font-size:16px;font-weight:400;line-height:1.4}
.cq-bet .cq-bet-hp{position:absolute;left:-9999px}
.cq-bet .cq-bet-note{margin:0;color:#475569}
.cq-bet .cq-bet-note a{color:var(--cq-bet-accent);text-decoration:underline}
@media (max-width:600px){.cq-bet{padding:16px}.cq-bet button{width:100%}}`;

  const card = document.createElement('aside');
  card.className = 'cq-bet';
  card.setAttribute('aria-label', 'WordPress テーマの先行案内');
  card.style.setProperty('--cq-bet-accent', accent);
  card.style.setProperty('--cq-bet-radius', radius);
  card.innerHTML = `
<p class="cq-bet-lead">店・会社のサイトをすぐ組める WordPress テーマ（制作者向け・準備中・先に知らせます）</p>
<button type="button" class="cq-bet-open" data-care-place="bet-theme" aria-expanded="false">先に知らせてほしい</button>
<div class="cq-bet-panel" hidden>
  <p>準備中です。まだ申し込みや支払いはできません。できたらメールで知らせます。</p>
  <form novalidate>
    <input type="email" name="email" autocomplete="email" placeholder="メールアドレス" aria-label="メールアドレス" required maxlength="254">
    <input class="cq-bet-hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
    <button type="submit">送る</button>
  </form>
  <p class="cq-bet-status" role="status" hidden></p>
  <p class="cq-bet-note">アドレスは、このテーマのお知らせにだけ使います。消したいときは feedback@orecticdesign.com へ。<a href="https://codequest.work/privacy-policy/" target="_blank" rel="noopener">プライバシーポリシー</a></p>
</div>`;
  mount.append(style, card);

  const open = card.querySelector('.cq-bet-open');
  const panel = card.querySelector('.cq-bet-panel');
  const form = card.querySelector('form');
  const status = card.querySelector('.cq-bet-status');
  const say = (text) => { status.textContent = text; status.hidden = !text; };
  let shownAt = 0;

  open.addEventListener('click', () => {
    panel.hidden = false;
    open.hidden = true;
    open.setAttribute('aria-expanded', 'true');
    shownAt = Date.now();
    count('click');
    (window.dataLayer = window.dataLayer || []).push({ event: 'bet_theme_click', place: 'bet-theme' });
    form.email.focus({ preventScroll: true });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const send = form.querySelector('button');
    if (send.disabled) return;
    if (!form.email.value || !form.email.checkValidity()) {
      say('メールアドレスを確かめてください。');
      return;
    }
    send.disabled = true;
    say('');
    try {
      const res = await post('signup', { email: form.email.value, website: form.website.value, tool, t: Date.now() - shownAt });
      if (!res.ok) throw new Error(String(res.status));
      form.hidden = true;
      say('受け付けました。');
    } catch {
      send.disabled = false;
      say('送れませんでした。時間をおいて、もう一度お試しください。');
    }
  });

  count('page');
  new IntersectionObserver((entries, observer) => {
    if (entries.some((x) => x.isIntersecting)) {
      count('view');
      observer.disconnect();
    }
  }, { threshold: 0.5 }).observe(card);
})();
