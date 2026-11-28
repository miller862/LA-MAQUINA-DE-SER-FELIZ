export type Punto = [number, number];

// PRNG con semilla (mulberry32): la demo da siempre el mismo resultado para el mismo k
function azarConSemilla(semilla: number) {
  return () => {
    semilla = (semilla + 0x6d2b79f5) | 0;
    let t = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const d2 = (a: Punto, b: Punto) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;

/** Lloyd con inicio k-means++. */
export function kmeans(puntos: Punto[], k: number, semilla = 7, maxIter = 100) {
  const azar = azarConSemilla(semilla);
  const centroides: Punto[] = [puntos[Math.floor(azar() * puntos.length)]];
  const dist = puntos.map(p => d2(p, centroides[0]));
  while (centroides.length < k) {
    let r = azar() * dist.reduce((s, v) => s + v, 0);
    let i = 0;
    for (; i < puntos.length - 1; i++) {
      r -= dist[i];
      if (r <= 0) break;
    }
    centroides.push(puntos[i]);
    puntos.forEach((p, j) => { dist[j] = Math.min(dist[j], d2(p, puntos[i])); });
  }

  const etiquetas: number[] = new Array(puntos.length).fill(-1);
  let iteraciones = 0;
  while (iteraciones < maxIter) {
    iteraciones++;
    let cambios = 0;
    puntos.forEach((p, j) => {
      let mejor = 0;
      for (let c = 1; c < k; c++) if (d2(p, centroides[c]) < d2(p, centroides[mejor])) mejor = c;
      if (etiquetas[j] !== mejor) { etiquetas[j] = mejor; cambios++; }
    });
    if (cambios === 0) break;
    const suma = Array.from({ length: k }, () => [0, 0, 0]);
    puntos.forEach((p, j) => { const s = suma[etiquetas[j]]; s[0] += p[0]; s[1] += p[1]; s[2]++; });
    suma.forEach((s, c) => { if (s[2]) centroides[c] = [s[0] / s[2], s[1] / s[2]]; });
  }

  const inercia = puntos.reduce((s, p, j) => s + d2(p, centroides[etiquetas[j]]), 0);
  return { etiquetas, centroides, inercia, iteraciones };
}
