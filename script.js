const menu = document.getElementById('menu');
const openBtn = document.querySelector('.menu-btn');
const closeBtn = document.querySelector('.menu-close');

function setMenu(open) {
  menu.hidden = !open;
  openBtn.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
  (open ? closeBtn : openBtn).focus();
}

openBtn.addEventListener('click', () => setMenu(true));
closeBtn.addEventListener('click', () => setMenu(false));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });

document.querySelectorAll('[data-copy]').forEach(btn => {
  btn.addEventListener('click', async () => {
    const text = btn.dataset.copy;
    const label = btn.querySelector('span');
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch (e) {
      const t = document.createElement('textarea');
      t.value = text;
      t.style.position = 'fixed';
      t.style.opacity = '0';
      document.body.appendChild(t);
      t.select();
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      document.body.removeChild(t);
    }
    label.textContent = ok ? 'Copied' : 'Copy failed';
    setTimeout(() => { label.textContent = 'Copy'; }, 2000);
  });
});

document.querySelectorAll('.sub-form').forEach(form => {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const msg = document.querySelector('.sub-msg');
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    msg.textContent = 'Subscribing...';
    try {
      const r = await fetch(form.action, {method:'POST', body:new FormData(form), headers:{Accept:'application/json'}});
      const d = await r.json();
      if (d.success) { form.reset(); msg.textContent = 'Thank you! You are subscribed.'; }
      else msg.textContent = 'Something went wrong. Please try again.';
    } catch (err) { msg.textContent = 'Something went wrong. Please check your internet and try again.'; }
    btn.disabled = false;
  });
});
