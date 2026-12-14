---
title: "K-means, E-means, O-means y *D-means* sobre una encuesta política"
date: "2026-11-28"
lang: "es"
postId: "clustering"
order: 3
featured: true
tipo: "Ciencia de datos"
nombre: "Clusterización de opiniones políticas"
summary: "Cuatro algoritmos de agrupamiento sobre una encuesta de opinión política: ¿las personas que responden parecido se identifican con la misma etiqueta? En D-means, un clasificador decide los casos dudosos."
problema: "Las etiquetas políticas (peronista, liberal, de izquierda) no siempre coinciden con lo que la gente piensa sobre temas concretos. Sin mirar la etiqueta, ¿qué grupos forman las respuestas y cuánto se parecen a los bloques políticos?"
enfoque: "Agrupar a 132 encuestados según 17 respuestas de actitud (frases del debate público y opinión sobre ocho países) con K-means, E-means, O-means y D-means, y comparar cada partición con tres bloques armados a partir de la etiqueta de cada persona. En D-means, una regresión logística con validación cruzada decide los casos de frontera."
stack: ["Python", "pandas", "scikit-learn", "NumPy", "SciPy", "d-means", "Observable Plot"]
tecnicas: ["Clustering", "PCA", "Regresión logística", "Validación cruzada", "Método húngaro", "ARI"]
resultado: "K-means arma un grupo con 47 peronistas y personas de izquierda sobre 51, pero en conjunto la partición se parece poco a los bloques (ARI 0,17). D-means, con el clasificador como decisor, sube el ARI a 0,32 (de 0,19 a 0,37 según la semilla). Muestra no probabilística de 132 personas."
repo: "https://github.com/miller862/Opinion-Analysis-with-ML"
cover: "/img/proyectos/clustering-datos.png"
coverAlt: "Los 132 encuestados proyectados en dos dimensiones y coloreados por bloque político"
notebook: "clustering"
draft: false
---
