// En el frontmatter, la frase que va en rojo se marca con asteriscos: "Título con *frase en rojo*".
export function tituloPartes(titulo: string): { texto: string; rojo: boolean }[] {
  return titulo.split(/\*([^*]+)\*/).map((texto, i) => ({ texto, rojo: i % 2 === 1 })).filter(p => p.texto);
}

export const tituloPlano = (titulo: string) => titulo.replace(/\*/g, '');
