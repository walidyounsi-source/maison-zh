# Conciergerie Maison ZH

Le chatbot est local et déterministe. `lib/knowledge.ts` porte une base structurée par catégorie, avec identifiants, expressions, réponses, références, sources, statuts, dates et actions. Les entrées concernant les plats sont tirées du catalogue. `lib/faq.ts` porte les amorces, les règles de priorité, le contexte et les réponses de repli.

Le moteur normalise les accents et utilise des variantes françaises pour identifier les sujets. Il reprend le profil d’événement, les quantités exprimées en chiffres et les dates au format ISO dans les échanges récents. L’utilisateur peut choisir de transmettre ces détails à son configurateur. Les questions chiffrées compatibles réutilisent le moteur d’estimation.

Aucune conversation n’est envoyée à un service ni stockée en base. Les demandes d’allergie sont dirigées vers une validation humaine. Aucun accès aux dossiers prospects, aucune confirmation de date ni action contractuelle. Les entrées au statut `pending` constituent la liste des sujets à faire valider par Zahra.

La correction orthographique générale, les dates en langage naturel, la qualification progressive étendue et un éventuel fournisseur LLM restent des évolutions possibles.
