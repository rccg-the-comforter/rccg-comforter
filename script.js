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
      // no-cors: the browser sends the form and does not try to read the reply,
      // which avoids Safari errors. It only fails if the request cannot be sent.
      await fetch(form.action, {method:'POST', body:new FormData(form), mode:'no-cors'});
      form.reset();
      msg.textContent = 'Thank you! You are subscribed.';
    } catch (err) {
      msg.textContent = 'We could not send that. Please check your internet and try again.';
    }
    btn.disabled = false;
  });
});
