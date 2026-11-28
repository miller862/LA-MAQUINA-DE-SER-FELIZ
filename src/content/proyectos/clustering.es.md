---
title: "K-means, E-means, O-means y *D-means*"
date: "2026-11-28"
lang: "es"
postId: "clustering"
order: 3
featured: true
tipo: "Ciencia de datos"
nombre: "Cuatro formas de agrupar"
summary: "Comparación de cuatro algoritmos de agrupamiento sobre los mismos datos, con un modelo de decisión simulado para D-means. Primera versión, con datos sintéticos."
problema: "K-means agrupa por distancia, pero con textos los grupos que importan son categorías humanas (temas, intenciones) que la geometría de los embeddings no siempre respeta."
enfoque: "Comparar K-means con tres variantes del paquete d-means sobre los mismos datos y con las mismas métricas: E-means (mini-lotes con promedio móvil), O-means (asignación en dos niveles) y D-means (un modelo de decisión resuelve los puntos de frontera)."
stack: ["Python", "scikit-learn", "NumPy", "SciPy", "d-means", "Observable Plot"]
tecnicas: ["Clustering", "Mini-batch", "Método húngaro", "ARI"]
resultado: "Con datos sintéticos y el decisor simulado, D-means logra el mejor ARI (0,51) y sube la exactitud de K-means del 57 % al 63 %; E-means y O-means llegan al 67 %. Son números de una simulación, no de textos reales."
cover: "/img/proyectos/clustering-datos.png"
coverAlt: "Los 1.200 puntos sintéticos coloreados por tema"
notebook: "clustering"
draft: false
---
