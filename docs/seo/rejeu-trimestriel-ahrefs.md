# Rejeu trimestriel des exports Ahrefs (content gap et Batch Analysis)

Deux relevés à refaire chaque trimestre, avec un compte Ahrefs : le content gap contre les concurrents (S1) et la Batch Analysis des 60 URL de la SERP (S34). Les exports bruts restent hors du dépôt. Prochaine échéance : début mars 2027, puis début juin, septembre et décembre 2027. Référence actuelle : exports du 30 novembre 2026.

## Où placer les exports

Un dossier par session, hors dépôt : `~/Downloads/ahrefs-waimia-AAAA-MM/`, avec les mêmes noms de fichier que la session de novembre 2026 (`21-content-gap-6-concurrents.csv`, `33-ahrefs-batch-60-pages-serp.csv`). Ne jamais copier un export dans le dépôt : seul un extrait de 50 lignes au plus, utile à une décision, peut entrer dans `docs/seo/`.

## Content gap (S1)

1. Ahrefs, Site Explorer, Content gap : waimia.com contre les concurrents de `docs/seo/competitors.json`. Réglage de l'export de novembre : aucun classement de waimia.com, au moins un concurrent classé (c'est pourquoi le seuil par défaut du script est 1). Exporter en CSV.
2. Lire le résultat :

```
python3 -I scripts/seo/content_gap.py ~/Downloads/ahrefs-waimia-AAAA-MM/21-content-gap-6-concurrents.csv --no-branded --min-volume 100 --top 50
```

Options utiles : `--min-competitors 2` (au moins deux concurrents classés, signal plus fort), `--max-kd 30`, `--max-position 20`, `--format csv --top 0` pour tout sortir, `--target-rank-above 50` pour compter aussi les requêtes où waimia.com est au-delà de la position 50.

3. Lecture : le fichier de novembre contient 3 447 requêtes, dont beaucoup hors offre (RH, ERP, comptabilité, marques des concurrents). Trier à la main les requêtes qui relèvent de l'offre avant de proposer une page, sans reprendre le volume brut comme objectif.

## Batch Analysis des 60 URL (S34)

La liste des 60 URL est dans `docs/seo/batch-60-urls.txt` : 17 pages de waimia.com et les pages concurrentes de la SERP de chaque requête (43 URL), tirées du fichier 33 de novembre 2026. Une cible par ligne, sans schéma, comme dans l'export.

1. Ahrefs, Batch analysis : coller le contenu de `docs/seo/batch-60-urls.txt`, laisser le mode par défaut (l'export de novembre a `prefix` pour une URL avec chemin, `subdomains` pour un domaine nu). Lancer, puis exporter en CSV.
2. Enregistrer l'export dans `~/Downloads/ahrefs-waimia-AAAA-MM/33-ahrefs-batch-60-pages-serp.csv`.
3. Comparer à l'export précédent :

```
python3 -I scripts/seo/batch_delta.py ~/Downloads/ahrefs-waimia-2026-11/33-ahrefs-batch-60-pages-serp.csv ~/Downloads/ahrefs-waimia-AAAA-MM/33-ahrefs-batch-60-pages-serp.csv --only-changes
```

Le script apparie les URL sur la cible normalisée et sort, par URL, UR, DR et domaines référents (avant, après, écart). Code de sortie 2 si une URL manque d'un des deux côtés (liste modifiée entre deux sessions). Une cellule vide pour les domaines référents vaut 0 ; vide pour UR ou DR donne `n/d` et le statut « valeur manquante » : à relire, jamais à compléter à la main.

4. Limites de lecture : le DR est celui du domaine, identique pour toutes les URL d'un même site. Les domaines référents de waimia.com (978 sur la page d'accueil en novembre) sont gonflés par les réseaux de liens automatiques décrits dans le Backlink Audit (annexe K.5.4) : suivre l'écart, pas le total, et ne pas l'interpréter comme un gain d'autorité réelle. Les 60 URL ne couvrent que les requêtes du pack de novembre ; si la liste change, mettre à jour `batch-60-urls.txt` avant le rejeu et le dire dans le compte rendu.

## Si Ahrefs n'est pas disponible

Écrire `non relevé` avec la raison dans le compte rendu du bilan mensuel. Aucun chiffre estimé, aucun export plus ancien présenté comme récent.
