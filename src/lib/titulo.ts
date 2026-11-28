// En el frontmatter, la frase que va en rojo se marca con asteriscos: "Título con *frase en rojo*".
// Los guiones entre letras pasan a U+2011 (no corta): "O-means" no se parte en dos renglones.
export function tituloPartes(titulo: string): { texto: string; rojo: boolean }[] {
  return titulo.split(/\*([^*]+)\*/)
    .map((texto, i) => ({ texto: texto.replace(/(\p{L})-(\p{L})/gu, '$1‑$2'), rojo: i % 2 === 1 }))
    .filter(p => p.texto);
}

export const tituloPlano = (titulo: string) => titulo.replace(/\*/g, '');
