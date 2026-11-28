---
title: "K-means, E-means, O-means and *D-means*"
date: "2026-11-28"
lang: "en"
postId: "clustering"
order: 3
featured: true
tipo: "Data science"
nombre: "Four ways to cluster"
summary: "A comparison of four clustering algorithms on the same data, with a simulated decision model for D-means. First version, on synthetic data."
problema: "K-means groups by distance, but with text the groups that matter are human categories (topics, intents) that embedding geometry does not always respect."
enfoque: "Compare K-means with three variants from the d-means package on the same data and with the same metrics: E-means (mini-batches with a moving average), O-means (two-level assignment) and D-means (a decision model settles the boundary points)."
stack: ["Python", "scikit-learn", "NumPy", "SciPy", "d-means", "Observable Plot"]
tecnicas: ["Clustering", "Mini-batch", "Hungarian method", "ARI"]
resultado: "On synthetic data with the simulated decider, D-means gets the best ARI (0.51) and lifts K-means accuracy from 57% to 63%; E-means and O-means reach 67%. These are numbers from a simulation, not from real text."
cover: "/img/proyectos/clustering-datos.png"
coverAlt: "The 1,200 synthetic points coloured by topic"
notebook: "clustering"
draft: false
---
