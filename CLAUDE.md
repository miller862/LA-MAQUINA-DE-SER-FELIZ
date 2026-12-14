# manuelmiller.com.ar

Portfolio de Manuel Miller (data scientist, politólogo) con blog secundario. Bilingüe ES/EN.
**Leé este archivo completo antes de proponer o tocar nada. Mantenelo actualizado al final de cada sesión de trabajo.**

Pregunta de control de todo el sitio: ¿esto parece falso y hecho con IA? Nada de cifras, capturas, clientes ni textos inventados; lo que falta va como `{{placeholder}}`.

## Stack y restricciones

- Astro 6 + @astrojs/mdx + @astrojs/rss + @astrojs/sitemap. Sin frameworks UI (sin React/Svelte), sin Tailwind, sin backend.
- Dependencias de cliente: `lenis` (smooth scroll), `@observablehq/plot` (gráficos, carga diferida), `leaflet` (mapas). Fuentes con @fontsource. No agregar dependencias sin preguntar.
- Deploy: Netlify conectado a GitHub, todas las ramas con deploy. `netlify.toml` tiene solo redirects; el build se configura en la UI. Node 24 (`.nvmrc`).
- Formulario de contacto: Web3Forms (`api.web3forms.com/submit`, clave pública en `Contact.astro`, honeypot `botcheck`). No usa Netlify Forms.
- `site: 'https://manuelmiller.com.ar'` en `astro.config.mjs`. El CSS se incrusta en cada HTML (`inlineStylesheets: 'always'`).
- El servidor Linode no se toca.

## Arquitectura

- **Colecciones** (`src/content.config.ts`, glob `**/*.{md,mdx}`):
  - `blog`: `postId, lang, title, date, description, tags, cover?, coverAlt?, draft`.
  - `proyectos`: `postId, lang, title, date, order, featured, tipo, nombre?, summary, problema, enfoque, stack[], tecnicas[], resultado, repo?, demo?, cover, coverAlt, notebook?, draft`. El cuerpo es opcional.
  - `notebooks`: la genera `scripts/ipynb-to-md.mjs`; no se edita ni se versiona.
- **Rutas**: ES sin prefijo (`/proyectos/`, `/blog/`, `/sobre-mi/`, `/contacto/`), EN bajo `/en/` (`/en/works/`, `/en/blog/`, `/en/about/`, `/en/contact/`). Las páginas de `src/pages` son envoltorios de pocas líneas; la lógica vive en `src/components/views/*` (Home, ProjectsIndex, BlogIndex, About, Contact, NotFound) y en `src/layouts/` (Base, ProjectLayout, PostLayout).
- **Bilingüismo**: cada entrada son dos archivos `slug.es.md` / `slug.en.md` con el mismo `postId`. UI en `src/i18n.ts` (`t()`, `localizedPath()` con test). `src/lib/contenido.ts` (`otraVersion`): si falta la traducción, el toggle va al índice de la sección y no se emite ese hreflang. Regla: **el código es uno solo para los dos idiomas**; solo cambian titulares, explicaciones y resultados.
- **Textos personales**: `src/data/perfil.ts` (CV + Sobre mí anterior; sin teléfono). Única fuente para home, Sobre mí, pie y contacto. Lo marcado "revisar" son adaptaciones mínimas del CV.
- **Visibilidad**: `draft: true` o `hiddenPostIds` en `src/content/visibility.ts`. Los borradores se ven en `npm run dev` y no en el build.
- **Títulos**: en el frontmatter, `*frase*` va en rojo (`src/lib/titulo.ts`); los guiones entre letras no cortan renglón.
- **SEO/infra**: `Base.astro` (canonical, hreflang, OG con `/og.png` por defecto o el cover raster, noindex en 404), RSS ES y EN (`src/lib/feed.js`), sitemap sin 404, 301 de las rutas viejas y del podcast en `netlify.toml`, 404 ES y EN.

## Sistema visual

- Tokens en `src/styles/tokens.css` con `light-dark()`: sin JS sigue al sistema; el toggle fija `data-theme`. `--ink-muted` claro es #64686F y `.bloque-rojo` usa `--accent` (los valores del documento de diseño no llegaban a 4,5:1). `--code-bg` es un punto más claro que `--paper-2` por el contraste de Shiki.
- Tipografías: Tinos Bold comprimida al 79 % (`.tinos-79`, `.titular`) para títulos; Archivo condensada para interfaz (`.eyebrow`, `.enlace`, `.etiqueta`) y a ancho normal para texto corrido; EB Garamond solo en la prosa del blog (`.prose`); JetBrains Mono para código y meta.
- `.nombre-gigante`: el ancho exacto sale de CSS (`100cqi / 3.1807` para "MILLER"), sin JS.
- Componentes: `.eyebrow`, `.en-rojo`, `.bloque-rojo`, `.figura` + `.credito`, `Ladrillos.astro`, `ProjectCard.astro`, `.boton`, `.split` (etiqueta 2/12 + contenido 10/12).
- Cabecera (`Header.astro`): la interna es sticky (`--alto-cabecera: 76px` en tokens; los `top` de otros sticky la suman). En celular el menú es un desplegable bajo la cabecera con velo difuminado (z-index negativos dentro de la cabecera; `--menu-top` lo pone el script).
- Mail: en ningún lado hay `mailto` a la vista; `MailRevelable.astro` muestra "MAIL" y revela la dirección al clic (pie, contacto, Sobre mí).
- Herramientas (`Herramientas.astro`, datos en `herramientas` de `perfil.ts`): franja animada en la home y mapa por grupos en Sobre mí. Logos oficiales en `public/img/herramientas/` (Simple Icons y repos oficiales; los SVG de un color van como máscara en `currentColor`, color de marca solo en hover; ggplot2 y sf son los stickers, en gris hasta el hover). Dibujados a mano (no tienen logo usable): cucharón para BeautifulSoup, cilindro para SQL y tres barras genéricas para Power BI (Microsoft no permite usar su ícono en un portfolio); Looker Studio usa la marca de Looker de Simple Icons. En la franja, Python y R van solo con logo junto a su etiqueta roja. Créditos de Git y R en el pie. No usar logos de marca redibujados.
- Proyectos: sin fechas en card ni ficha; `tipo` es "Desarrollo" o "Ciencia de datos" (EN: "Development", "Data science"). Notas: índice de los `h2` fijo a la izquierda desde 1100 px, resalta el apartado actual (`PostLayout.astro`); en pantallas chicas no se muestra. Marcas de tinta (`Tintas.astro`, SVG en `public/img/tinta/` usados como máscara CSS): margen derecho de las notas desde 1280 px, una cada dos minutos de lectura (3 a 8), se pintan al entrar y se borran al salir; fijas sin JS o con reduced motion.
- Lecciones: en grillas usar `minmax(0, 1fr)`; los titulares comprimidos necesitan `min-width: 0` y `justify-self: stretch` (ya en `.titular`); los reveal laterales solo desde 1280 px; un texto con `scaleX` ocupa su ancho sin escalar, así que si desborda se centra con `place-items: unsafe center` (cards de proyecto, que además topan la letra en `11cqi`); en estilos con scope, `html:not(.js)` va dentro de `:global()`.
- Movimiento (`src/scripts/motion.ts`): loader solo en la primera página de la sesión (fuentes listas o 800 ms), reveal con IntersectionObserver, shuffle, parallax, barra de progreso, Lenis. Todo se apaga con reduced motion y el sitio se ve completo sin JS.
- Código: Shiki `github-light-high-contrast` / `github-dark-high-contrast` con `src/lib/shiki.mjs` (```py title="x.py" {2,4-6}), botón de copiar en `src/scripts/copiar-codigo.ts`.

## Notebooks

- `notebooks/<nombre>.ipynb`, bilingües: celdas de texto con tag `lang:es` o `lang:en`, código sin tag (compartido). `site:hide` no se muestra en el sitio; `site:plot=<id>` deja el PNG como respaldo y `NotebookPlots.astro` lo reemplaza por un gráfico (registro de ids en ese componente).
- Se ejecutan con el entorno aislado `notebooks/.venv` (uv, git-ignorado; tiene pandas y openpyxl además de scikit-learn, SciPy, matplotlib y `dmeans`). La última celda exporta un JSON chico a `public/data/<nombre>/`. Netlify no corre Python: se versionan el `.ipynb` ya ejecutado y el JSON.
- `astro.config.mjs` llama a `scripts/ipynb-to-md.mjs`, que genera `src/content/notebooks/` y `public/notebooks/` (git-ignorados) con cualquier comando.
- Paleta categórica de los gráficos: la validada del skill dataviz (8 colores; por eso el slider de k llega a 8).
- `NotebookPlots.astro` tiene ayudas comunes (`dispersion`, `cruces`, `rastro`, `conDeslizador`, `conOpciones`) para los gráficos que reproducen un algoritmo paso a paso; los datos de cada paso los calcula el notebook y van en el JSON.

## Estado

- 2026-11-28: reconversión a portfolio terminada en la rama `rediseno-portfolio` (etapas 1 a 7), pendiente de merge a `main` con OK del autor. En `main` local hay un commit sin pushear que saca el podcast del sitio publicado (el push a `main` necesita permiso).
- 2026-12-13 (sin commitear): sacadas dos experiencias y el portugués; "Hablemos" va a contacto; mail revelable; título de invitación en contacto; cabecera sticky; menú móvil nuevo; herramientas con logos (incluye pandas y scikit-learn); textos de presentación nuevos del autor (titular y bajada de la home, Sobre mí); la home ya no repite los párrafos de Sobre mí; "Análisis" pasó a "Habilidades" (6 áreas, textos elegidos por el autor).
- Publicados: blog `rituales` y `poder-amabilidad-humanidad`; proyectos `codificador-preguntas-abiertas` y `clustering`.
- 2026-12-14 (sin commitear): `clustering` rehecho con la encuesta del TP de la maestría (repo `miller862/Opinion-Analysis-with-ML`, `data/134NODUMMY.xlsx`): K-means, E-means, O-means y D-means sobre 17 actitudes, comparados contra 3 bloques políticos (nombre en la card: "Clusterización de opiniones políticas"); cada método tiene su gráfico interactivo paso a paso. D-means usa como decisor una regresión logística (Jev pide clave de OpenRouter con crédito). Se borraron `src/lib/kmeans.ts` y su test. En el repo del TP quedaron sin commitear el README corregido y `3.Python_sitio/` con una copia del notebook.
- Borrador: `radar-inmobiliario` (espera ficha, captura y `public/data/radar/avisos.geojson`).
- Verificado en la etapa 7 (build local): 0 links internos rotos, 0 desborde horizontal a 1440/1024/768/390, accesibilidad 100 y performance 95-99 en Lighthouse mobile salvo la nota de amabilidad (89: carga EB Garamond normal, itálica y latin-ext por la Ž de Žižek).
- Pendientes del autor: renombrar el repo de GitHub (`LA-MAQUINA-DE-SER-FELIZ`; después actualizar `repoSitio` en `perfil.ts` y el remote), captura real del codificador, contenido del radar, revisar los textos de `clustering`, OK para commitear y pushear el repo del TP, revisar los textos marcados "revisar".
- Ideas fuera de alcance: ilustraciones de tinta con microanimación, analytics sin cookies.

## Convenciones de trabajo

- Explorar antes de proponer; proponer opciones antes de implementar.
- Cambios chicos y deployables; `npm run build` y `npm test` antes de dar por terminado.
- No commitear ni pushear sin pedido. Merge a `main` solo con confirmación explícita.
- OJO en sesiones de Cowork: editar archivos vía herramientas de Windows puede dejar la vista del mount de la VM desincronizada (archivos truncados al hacer build). Si el build falla con errores de sintaxis raros, reescribir el archivo desde bash.
- Borradores e ideas del autor en `Escritos e ideas/` (no tocar sin pedido). Ningún Word va al repo (`*.docx`, `*.doc`, `*.dotx` en `.gitignore`).
- Documentos de diseño en `docs/` (git-ignorado: describen infraestructura privada).
