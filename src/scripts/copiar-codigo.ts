const en = document.documentElement.lang === 'en';
const textos = en ? { copiar: 'Copy', copiado: 'Copied', aria: 'Copy code' } : { copiar: 'Copiar', copiado: 'Copiado', aria: 'Copiar código' };

document.querySelectorAll<HTMLElement>('figure.codigo').forEach(fig => {
  const pre = fig.querySelector('pre');
  if (!pre || !navigator.clipboard) return;
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.className = 'codigo__copiar';
  boton.textContent = textos.copiar;
  boton.setAttribute('aria-label', textos.aria);
  boton.addEventListener('click', async () => {
    await navigator.clipboard.writeText(pre.innerText);
    boton.textContent = textos.copiado;
    setTimeout(() => { boton.textContent = textos.copiar; }, 1600);
  });
  fig.append(boton);
});
