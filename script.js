/* Personal Digital CV: interaksi dasar (tanpa library) */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 1. Navigasi: pil oranye yang meluncur ke bagian aktif */
const nav = $('#nav'), ind = $('.nav-ind'), links = $$('#menu a');
function moveInd(a) {
  if (!a || innerWidth <= 980) return;
  const n = nav.getBoundingClientRect(), r = a.getBoundingClientRect();
  ind.style.width = r.width + 'px';
  ind.style.transform = `translateX(${r.left - n.left - 2}px)`;
}
function setActive(id) {
  links.forEach(a => {
    const on = a.getAttribute('href') === '#' + id;
    on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
    if (on) moveInd(a);
  });
}
const seen = new IntersectionObserver(es => {
  es.forEach(e => e.isIntersecting && setActive(e.target.id));
}, { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => seen.observe(s));
setActive('profile');
addEventListener('resize', () => moveInd($('#menu a[aria-current]')));

/* 2. Menu hamburger di layar kecil */
const burger = $('#burger');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
links.forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
}));

/* 3. Filter kartu (Experience & Project) */
$$('.chips').forEach(group => {
  const cards = $$('[data-cat]', $(group.dataset.target));
  group.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    $$('button', group).forEach(x => x.classList.toggle('on', x === b));
    cards.forEach(c => c.hidden = b.dataset.f !== 'all' && c.dataset.cat !== b.dataset.f);
  });
});

/* 4. Parallax halus: dekorasi mengikuti gerak mouse (hanya perangkat mouse) */
if (!calm && matchMedia('(pointer: fine)').matches) {
  const items = $$('[data-d]');
  addEventListener('mousemove', e => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    items.forEach(el => {
      const d = +el.dataset.d;
      el.style.translate = `${x * d * 2}px ${y * d * 2}px`;
    });
  }, { passive: true });
}

/* 5. Klik foto = konfeti */
$('#avatar').addEventListener('click', e => {
  if (calm) return;
  const colors = ['#FF7E7E', '#FFC62E', '#FF9330', '#5546E8', '#3E4A78', '#0F8577'];
  for (let i = 0; i < 22; i++) {
    const c = document.createElement('i');
    c.className = 'confetti';
    c.style.background = colors[i % colors.length];
    c.style.left = e.clientX + 'px';
    c.style.top = e.clientY + 'px';
    document.body.appendChild(c);
    const a = Math.random() * Math.PI * 2, d = 80 + Math.random() * 140;
    c.animate([
      { transform: 'translate(0,0) rotate(0)', opacity: 1 },
      { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d + 90}px) rotate(${Math.random() * 540}deg)`, opacity: 0 }
    ], { duration: 900 + Math.random() * 400, easing: 'cubic-bezier(.2,.8,.4,1)' }).onfinish = () => c.remove();
  }
});

/* 5b. Salin email + notifikasi kecil */
const toast = $('#toast');
function say(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
}
$('#copy').addEventListener('click', async () => {
  const mail = 'najwaamara68@gmail.com';
  try {
    await navigator.clipboard.writeText(mail);
    say('Email disalin');
  } catch {
    say('Gagal menyalin. Salin manual: ' + mail);
  }
});

/* 5c. Percikan bintang kecil saat klik (hanya perangkat mouse) */
if (!calm && matchMedia('(pointer: fine)').matches) {
  /* percikan bintang kecil saat klik */
  addEventListener('click', e => {
    for (let i = 0; i < 6; i++) {
      const s = document.createElement('i');
      s.className = 'spark';
      s.style.left = e.clientX - 4 + 'px'; s.style.top = e.clientY - 4 + 'px';
      document.body.appendChild(s);
      const a = i / 6 * Math.PI * 2;
      s.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 },
        { transform: `translate(${Math.cos(a) * 30}px,${Math.sin(a) * 30}px) scale(0)`, opacity: 0 }],
        { duration: 500, easing: 'ease-out' }).onfinish = () => s.remove();
    }
  });
}

/* 6. Tahun di footer */
$('#yr').textContent = new Date().getFullYear();

/* 7. Printilan latar: bentuk kecil & blob di tiap bagian.
   Bentuk berputar saat scroll dan menjauh saat didekati kursor. */
(() => {
  const C = { coral: '#FF7E7E', orange: '#FF9330', sun: '#FFC62E', indigo: '#7B6CF0', teal: '#2BB5A3' };
  const B = { cor: ['#FF7E7E', '#FF9330'], sun: ['#FFC62E', '#FF9330'], ind: ['#8D86F2', '#FF7E7E'], tea: ['#4CC9B5', '#FFC62E'] };
  /* [bentuk, warna, ukuran px, kiri %, atas %, arah putar]; bentuk: sq ci ring tri pl sp */
  const S = {
    profile: [['pl', 'teal', 28, 46, 10, 1], ['ring', 'indigo', 40, 55, 90, -1], ['sq', 'coral', 20, 36, 72, 1], ['ci', 'teal', 16, 70, 8, -1]],
    about: [['sq', 'coral', 28, 4, 12, 1], ['ci', 'sun', 20, 94, 18, -1], ['tri', 'indigo', 26, 90, 80, 1], ['ring', 'teal', 44, 6, 85, -1], ['pl', 'orange', 22, 50, 95, 1]],
    education: [['ci', 'orange', 30, 92, 20, 1], ['sq', 'indigo', 24, 95, 70, -1], ['sp', 'sun', 40, 3, 60, 1], ['pl', 'coral', 24, 60, 10, -1]],
    skills: [['ring', 'coral', 46, 3, 10, 1], ['sq', 'teal', 22, 96, 92, -1], ['tri', 'orange', 24, 8, 92, 1], ['ci', 'indigo', 16, 55, 4, -1]],
    experience: [['sq', 'sun', 30, 95, 6, 1], ['ci', 'coral', 22, 3, 30, -1], ['pl', 'teal', 26, 96, 50, 1], ['tri', 'indigo', 26, 4, 78, -1], ['ring', 'orange', 38, 90, 95, 1]],
    project: [['ci', 'teal', 24, 3, 8, 1], ['sq', 'coral', 26, 50, 3, -1], ['tri', 'sun', 26, 96, 70, 1], ['pl', 'indigo', 24, 4, 60, -1], ['ring', 'orange', 40, 92, 92, 1]],
    certificates: [['sq', 'orange', 26, 94, 10, 1], ['ci', 'indigo', 20, 4, 25, -1], ['sp', 'coral', 38, 95, 60, 1], ['tri', 'teal', 24, 6, 88, -1], ['pl', 'sun', 24, 60, 94, 1]],
    contact: [['ci', 'coral', 40, 4, 20, 1], ['sq', 'indigo', 26, 90, 70, -1], ['ring', 'sun', 44, 80, 10, 1], ['tri', 'orange', 26, 10, 86, -1], ['pl', 'teal', 24, 50, 92, 1]]
  };
  /* [warna, ukuran px, kiri %, atas %] */
  const BL = { profile: ['cor', 360, -8, 50], about: ['sun', 300, 90, -6], education: ['ind', 320, -6, 40], skills: ['sun', 340, -8, 30], experience: ['ind', 320, 92, 18], project: ['cor', 340, -6, 55], certificates: ['tea', 300, 90, 30], contact: ['sun', 360, 86, 35] };
  const shapes = [], small = innerWidth < 620;

  Object.entries(S).forEach(([id, list]) => {
    const sec = document.getElementById(id);
    if (!sec) return;
    const b = BL[id], blob = document.createElement('i');
    blob.className = 'blob';
    blob.style.cssText = `--s:${b[1]}px;--b1:${B[b[0]][0]};--b2:${B[b[0]][1]};left:${b[2]}%;top:${b[3]}%`;
    sec.prepend(blob);
    list.slice(0, small ? 3 : list.length).forEach(([t, c, s, l, tp, k]) => {
      let el;
      if (t === 'sp') {
        const w = document.createElement('div');
        w.innerHTML = '<svg><use href="#sp"/></svg>';
        el = w.firstChild;
      } else el = document.createElement('i');
      el.setAttribute('class', `shape t-${t}`);
      el.setAttribute('aria-hidden', 'true');
      el.style.cssText = `--s:${s}px;--c:${C[c]};--k:${k};left:${l}%;top:${tp}%;animation-delay:${(-Math.random() * 5).toFixed(1)}s`;
      sec.prepend(el);
      shapes.push(el);
    });
  });

  if (calm) return;
  /* putar saat scroll */
  addEventListener('scroll', () => document.documentElement.style.setProperty('--sy', scrollY * .08 + 'deg'), { passive: true });
  /* menjauh & membesar saat didekati kursor (hanya perangkat mouse) */
  if (!matchMedia('(pointer: fine)').matches) return;
  let busy = false, mx = 0, my = 0;
  addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    if (busy) return;
    busy = true;
    requestAnimationFrame(() => {
      busy = false;
      shapes.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > innerHeight + 200) return;
        const dx = r.left + r.width / 2 - mx, dy = r.top + r.height / 2 - my;
        const d = Math.hypot(dx, dy) || 1, f = Math.max(0, 1 - d / 150);
        el.style.translate = f ? `${dx / d * f * 46}px ${dy / d * f * 46}px` : '';
        el.style.scale = f ? 1 + f * .6 : '';
      });
    });
  }, { passive: true });
})();
