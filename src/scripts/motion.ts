import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

function revelar() {
  const io = new IntersectionObserver(entradas => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

// El loader solo aparece en la primera página de la sesión (lo marca el script del <head>).
const loader = document.getElementById('loader');
if (loader && root.classList.contains('con-loader')) {
  const listo = Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 800))]);
  listo.then(() => {
    loader.classList.add('fuera');
    setTimeout(() => loader.remove(), 600);
    try { sessionStorage.setItem('visto', '1'); } catch {}
    revelar();
  });
} else {
  loader?.remove();
  revelar();
}

if (!reduce && matchMedia('(hover: hover)').matches) {
  document.querySelectorAll<HTMLElement>('[data-shuffle]').forEach(el => {
    const original = el.textContent?.trim() ?? '';
    if (!el.hasAttribute('aria-label') && el.matches('a, button')) el.setAttribute('aria-label', original);
    let timer = 0;
    el.addEventListener('mouseenter', () => {
      el.style.minWidth = `${el.offsetWidth}px`;
      clearTimeout(timer);
      let i = 0;
      const paso = () => {
        if (i >= original.length) { el.textContent = original; return; }
        const resto = [...original.slice(i)].sort(() => Math.random() - .5).join('');
        el.textContent = original.slice(0, i) + resto;
        i++;
        timer = window.setTimeout(paso, 40);
      };
      paso();
    });
  });
}

const parallax = reduce ? [] : [...document.querySelectorAll<HTMLElement>('[data-parallax]')];
const barra = document.getElementById('progreso');

function alScrollear() {
  const max = root.scrollHeight - innerHeight;
  if (barra) {
    barra.style.height = `${max > 0 ? (scrollY / max) * 100 : 0}px`;
    barra.classList.toggle('visible', scrollY > 100);
  }
  for (const el of parallax) {
    const r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) continue;
    const p = (innerHeight - r.top) / (innerHeight + r.height);
    // la imagen mide 130 % del bloque: ±11,5 % de su alto equivale a ±15 % del bloque
    (el.firstElementChild as HTMLElement).style.transform = `translate3d(0, ${(p - .5) * 23}%, 0)`;
  }
}

if (reduce) {
  addEventListener('scroll', alScrollear, { passive: true });
} else {
  new Lenis({ autoRaf: true }).on('scroll', alScrollear);
}
alScrollear();
