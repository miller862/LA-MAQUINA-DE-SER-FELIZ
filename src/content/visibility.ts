// VISIBILIDAD DE ENTRADAS (fuente unica para ES + EN)
//
// Para OCULTAR una entrada en AMBOS idiomas, agrega su `postId` a esta lista.
// Para volver a publicarla, quitalo. Un solo cambio afecta ES e EN a la vez,
// porque las traducciones comparten el mismo `postId`.
//
// Ejemplo:
//   export const hiddenPostIds = new Set<string>([
//     'analisis-sentimiento',   // oculta la entrada en es y en
//   ]);

export const hiddenPostIds = new Set<string>([
]);

// Devuelve true si la entrada debe mostrarse (no esta en draft ni oculta por postId).
// En `npm run dev` los borradores se ven, para poder revisarlos antes de publicar.
export function isPublished(entry: { data: { draft?: boolean; postId: string } }): boolean {
  if (entry.data.draft && !import.meta.env.DEV) return false;
  if (hiddenPostIds.has(entry.data.postId)) return false;
  return true;
}
