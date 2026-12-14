#!/usr/bin/env python3
"""Content gap Ahrefs : requêtes où au moins N concurrents se classent et pas le site cible.

Entrée : export CSV « Content gap » d'Ahrefs (une colonne « <domaine>/: Organic Position »
par site analysé, plus Keyword, Intents, Volume, KD, CPC). Le site cible est le premier
domaine de l'export, ou celui donné par --target.

Sortie : tableau Markdown (défaut) ou CSV, trié par volume décroissant.
Python 3 standard, aucune dépendance. L'export brut reste hors du dépôt.

Exemples :
  python3 scripts/seo/content_gap.py ~/Downloads/ahrefs-AAAA-MM/21-content-gap-6-concurrents.csv
  python3 scripts/seo/content_gap.py export.csv --min-competitors 3 --top 100 --no-branded
  python3 scripts/seo/content_gap.py export.csv --format csv --top 200 > gap.csv
"""

import argparse
import csv
import sys

POS_SUFFIX = "/: Organic Position"
URL_SUFFIX = "/: URL"


def parse_args():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("csv_path", help="export Ahrefs « content gap » (CSV, UTF-8)")
    p.add_argument("--target", help="domaine cible (défaut : premier domaine de l'export)")
    p.add_argument("--min-competitors", "-n", type=int, default=1,
                   help="nombre minimal de concurrents classés (défaut : 1)")
    p.add_argument("--max-position", type=int, default=100,
                   help="un concurrent compte s'il est classé à cette position ou mieux (défaut : 100)")
    p.add_argument("--target-rank-above", type=int, default=0,
                   help="0 (défaut) : la cible est absente si aucune position. Sinon : absente aussi "
                        "si classée au-delà de cette position (ex. 50)")
    p.add_argument("--min-volume", type=int, default=0, help="volume mensuel minimal (défaut : 0)")
    p.add_argument("--max-kd", type=int, default=None, help="difficulté (KD) maximale")
    p.add_argument("--no-branded", action="store_true",
                   help="exclut les requêtes dont l'intention contient « Branded »")
    p.add_argument("--top", type=int, default=50, help="nombre de lignes en sortie (défaut : 50, 0 = toutes)")
    p.add_argument("--format", choices=("md", "csv"), default="md", help="format de sortie (défaut : md)")
    return p.parse_args()


def to_int(value):
    value = (value or "").strip().replace(" ", "").replace("\u202f", "")
    if not value:
        return None
    try:
        return int(float(value.replace(",", ".")))
    except ValueError:
        return None


def to_float(value):
    value = (value or "").strip().replace(",", ".")
    try:
        return float(value) if value else None
    except ValueError:
        return None


def main():
    args = parse_args()
    with open(args.csv_path, encoding="utf-8-sig", newline="") as fh:
        reader = csv.DictReader(fh)
        header = reader.fieldnames or []
        domains = [h[: -len(POS_SUFFIX)] for h in header if h.endswith(POS_SUFFIX)]
        for needed in ("Keyword", "Volume"):
            if needed not in header:
                sys.exit(f"Colonne « {needed} » absente : ce n'est pas un export content gap Ahrefs.")
        if not domains:
            sys.exit("Aucune colonne « <domaine>/: Organic Position » : ce n'est pas un export content gap Ahrefs.")
        target = args.target or domains[0]
        if target not in domains:
            sys.exit(f"Domaine cible « {target} » absent de l'export (domaines : {', '.join(domains)}).")
        competitors = [d for d in domains if d != target]

        total = 0
        rows = []
        for row in reader:
            total += 1
            if args.no_branded and "Branded" in (row.get("Intents") or ""):
                continue
            volume = to_int(row.get("Volume")) or 0
            if volume < args.min_volume:
                continue
            kd = to_int(row.get("KD"))
            if args.max_kd is not None and (kd is None or kd > args.max_kd):
                continue
            target_pos = to_int(row.get(target + POS_SUFFIX))
            if target_pos is not None and not (args.target_rank_above and target_pos > args.target_rank_above):
                continue
            ranked = []
            for d in competitors:
                pos = to_int(row.get(d + POS_SUFFIX))
                if pos is not None and pos <= args.max_position:
                    ranked.append((pos, d, (row.get(d + URL_SUFFIX) or "").strip()))
            if len(ranked) < args.min_competitors:
                continue
            ranked.sort()
            best = ranked[0]
            rows.append({
                "Requête": row["Keyword"],
                "Volume": volume,
                "KD": "" if kd is None else kd,
                "CPC": row.get("CPC", ""),
                "Intentions": row.get("Intents", ""),
                "Concurrents classés": len(ranked),
                "Meilleur concurrent": f"{best[1]} (#{best[0]})",
                "URL du meilleur": best[2],
                "Tous les concurrents": ", ".join(f"{d} #{p}" for p, d, _ in ranked),
                "Position cible": "" if target_pos is None else target_pos,
            })

    rows.sort(key=lambda r: (-r["Volume"], -r["Concurrents classés"], r["Requête"]))
    matched = len(rows)
    if args.top:
        rows = rows[: args.top]
    cols = ["Requête", "Volume", "KD", "CPC", "Concurrents classés", "Meilleur concurrent",
            "URL du meilleur", "Tous les concurrents", "Intentions"]
    if args.target_rank_above:
        cols.insert(5, "Position cible")

    if args.format == "csv":
        writer = csv.DictWriter(sys.stdout, fieldnames=cols, extrasaction="ignore", lineterminator="\n")
        writer.writeheader()
        writer.writerows(rows)
        return

    esc = lambda v: str(v).replace("|", "\\|").replace("\n", " ")
    print(f"Content gap : {target} contre {len(competitors)} concurrents ({', '.join(competitors)}).")
    print(f"{total} requêtes lues, {matched} où au moins {args.min_competitors} concurrents se classent "
          f"(position ≤ {args.max_position}) et pas {target}"
          + (f" (ou au-delà de la position {args.target_rank_above})" if args.target_rank_above else "")
          + f" ; {len(rows)} affichées, triées par volume.\n")
    print("| " + " | ".join(cols) + " |")
    print("|" + "|".join("---" for _ in cols) + "|")
    for r in rows:
        print("| " + " | ".join(esc(r[c]) for c in cols) + " |")


if __name__ == "__main__":
    main()
