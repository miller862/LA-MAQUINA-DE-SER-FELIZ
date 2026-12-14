---
title: "K-means, E-means, O-means and *D-means* on a political survey"
date: "2026-11-28"
lang: "en"
postId: "clustering"
order: 3
featured: true
tipo: "Data science"
nombre: "Clustering political opinions"
summary: "Four clustering algorithms on a political opinion survey: do people who answer alike identify with the same label? In D-means, a classifier settles the doubtful cases."
problema: "Political labels (Peronist, liberal, left-wing) do not always match what people think about concrete issues. Without looking at the label, what groups do the answers form, and how close are they to the political blocs?"
enfoque: "Cluster 132 respondents by 17 attitude answers (statements from public debate and views of eight countries) with K-means, E-means, O-means and D-means, and compare each partition with three blocs built from each person's label. In D-means, a cross-validated logistic regression settles the boundary cases."
stack: ["Python", "pandas", "scikit-learn", "NumPy", "SciPy", "d-means", "Observable Plot"]
tecnicas: ["Clustering", "PCA", "Logistic regression", "Cross-validation", "Hungarian method", "ARI"]
resultado: "K-means finds a group where 47 of 51 people are Peronist or left-wing, but overall the partition is only loosely related to the blocs (ARI 0.17). D-means, with the classifier as decider, lifts ARI to 0.32 (0.19 to 0.37 depending on the seed). Non-probability sample of 132 people."
repo: "https://github.com/miller862/Opinion-Analysis-with-ML"
cover: "/img/proyectos/clustering-datos.png"
coverAlt: "The 132 respondents projected onto two dimensions and coloured by political bloc"
notebook: "clustering"
draft: false
---
