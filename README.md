# manuelmiller.com.ar

Portfolio y blog de Manuel Miller. Sitio estático con [Astro](https://astro.build/), bilingüe (ES/EN), tema claro y oscuro.

## Cómo correrlo

```bash
npm install
npm run dev      # http://localhost:4321 (muestra también los borradores)
npm run build    # genera dist/
npm test         # tests de i18n, títulos, K-means, Shiki y el conversor de notebooks
```

## Dónde está cada cosa

| Querés cambiar… | Archivo |
|---|---|
| Textos personales (hero, manifiesto, análisis, CV, links) | `src/data/perfil.ts` |
| Textos de la interfaz (menú, botones, etiquetas) | `src/i18n.ts` |
| Colores, espaciado, radios | `src/styles/tokens.css` |
| Tipografía y componentes visuales | `src/styles/global.css` |
| Etiquetas de los tags del blog | `src/theme.ts` |
| Una nota del blog | `src/content/blog/slug.es.md` y `slug.en.md` |
| Un proyecto | `src/content/proyectos/slug.es.md` y `slug.en.md` (o `.mdx`) |
| Un notebook | `notebooks/<nombre>.ipynb` |
| Redirects | `netlify.toml` |

## Agregar una nota

```yaml
---
title: "Título, con *la frase en rojo* entre asteriscos"
date: "2026-12-01"
description: "Bajada corta para la card y para buscadores."
tags: ["politica", "filosofia"]
cover: "/img/retratos/retrato-x-800.jpg"
lang: es
postId: mi-nota          # el mismo en la versión EN
draft: false
---
```

Citas: `<blockquote><p>texto</p><footer>— Autor, <cite>Obra</cite></footer></blockquote>`.

## Agregar un proyecto

Frontmatter con la ficha: `title, date, lang, postId, order, featured, tipo, nombre, summary, problema, enfoque, stack, tecnicas, resultado, cover, coverAlt, draft` y opcionales `repo`, `demo`, `notebook`. El cuerpo es opcional. En `.mdx` el código se importa de un archivo para que sea el mismo en los dos idiomas.

## Notebooks

1. Crear el entorno una vez: `uv venv notebooks/.venv` y `uv pip install --python notebooks/.venv/Scripts/python.exe numpy scikit-learn scipy matplotlib nbformat nbclient ipykernel "git+https://github.com/gogoymh/d-means"`.
2. Editar el `.ipynb`: texto con tag `lang:es` o `lang:en`, código sin tag. `site:hide` no se muestra en el sitio; `site:plot=<id>` se reemplaza por un gráfico de `src/components/NotebookPlots.astro`.
3. Ejecutarlo completo (Jupyter o nbclient) desde `notebooks/`, así guarda las salidas y exporta el JSON a `public/data/<nombre>/`.
4. El build convierte el notebook solo.
