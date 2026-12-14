#!/usr/bin/env python3
"""Écart entre deux exports Ahrefs Batch Analysis : UR, DR et domaines référents par URL.

Entrées : l'ancien et le nouvel export CSV (colonnes Target, URL Rating, Domain Rating,
« Ref. domains / All »). Les lignes sont appariées sur la cible normalisée (sans schéma,
sans « www. », sans « / » final, en minuscules).
Une cellule vide d'Ahrefs vaut 0 pour les domaines référents (Ahrefs n'écrit rien quand il n'y en a pas)
et reste « n/d » pour UR et DR (écart non calculé).

Sortie : tableau Markdown (défaut) ou CSV. Python 3 standard, aucune dépendance.

  python3 scripts/seo/batch_delta.py ancien.csv nouveau.csv
  python3 scripts/seo/batch_delta.py ancien.csv nouveau.csv --only-changes --format csv
Code de sortie : 0 si tout est apparié (écarts éventuels compris), 2 si des URL manquent d'un côté.
"""

import argparse
import csv
import re
import sys

METRICS = [
    ("UR", "URL Rating", False),
    ("DR", "Domain Rating", False),
    ("Domaines référents", "Ref. domains / All", True),  # (libellé, colonne, vide = 0)
]


def norm(target):
    t = re.sub(r"^https?://", "", target.strip().lower())
    t = re.sub(r"^www\.", "", t)
    return t.rstrip("/")


def num(value, empty_is_zero):
    v = (value or "").strip().replace(",", ".").replace(" ", "").replace(" ", "")
    if not v or v == "-":
        return 0.0 if empty_is_zero else None
    try:
        return float(v)
    except ValueError:
        return None


def load(path):
    with open(path, encoding="utf-8-sig", newline="") as fh:
        reader = csv.DictReader(fh)
        cols = reader.fieldnames or []
        for needed in ["Target"] + [c for _, c, _ in METRICS]:
            if needed not in cols:
                sys.exit(f"{path} : colonne « {needed} » absente, ce n'est pas un export Batch Analysis.")
        out, dups = {}, []
        for row in reader:
            key = norm(row["Target"])
            if key in out:
                dups.append(key)
                continue
            out[key] = (row["Target"].strip(), {label: num(row[col], zero) for label, col, zero in METRICS})
    return out, dups


def fmt(v):
    if v is None:
        return "n/d"
    return str(int(v)) if float(v).is_integer() else f"{v:.1f}"


def delta(old, new):
    if old is None or new is None:
        return None
    return new - old


def sfmt(d):
    if d is None:
        return "n/d"
    s = fmt(abs(d))
    return "0" if d == 0 else ("+" if d > 0 else "-") + s


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("old_csv", help="ancien export Batch Analysis")
    ap.add_argument("new_csv", help="nouvel export Batch Analysis")
    ap.add_argument("--only-changes", action="store_true", help="n'affiche que les URL dont une valeur a bougé")
    ap.add_argument("--format", choices=("md", "csv"), default="md")
    args = ap.parse_args()

    old, dup_old = load(args.old_csv)
    new, dup_new = load(args.new_csv)
    labels = [m[0] for m in METRICS]
    cols = ["Cible"]
    for lab in labels:
        cols += [f"{lab} avant", f"{lab} après", f"{lab} écart"]
    cols.append("Statut")

    table, changed, missing = [], 0, 0
    table_all = []
    for key in list(new) + [k for k in old if k not in new]:
        o, n = old.get(key), new.get(key)
        name = (n or o)[0]
        row = {"Cible": name}
        if o is None or n is None:
            status = "absente de l'ancien export" if o is None else "absente du nouvel export"
            missing += 1
            for lab in labels:
                row[f"{lab} avant"] = fmt(o[1][lab]) if o else ""
                row[f"{lab} après"] = fmt(n[1][lab]) if n else ""
                row[f"{lab} écart"] = ""
        else:
            diffs = {lab: delta(o[1][lab], n[1][lab]) for lab in labels}
            moved = any(d not in (None, 0) for d in diffs.values())
            changed += moved
            gap = any(d is None for d in diffs.values())
            status = "changé" if moved else ("valeur manquante" if gap else "identique")
            for lab in labels:
                row[f"{lab} avant"] = fmt(o[1][lab])
                row[f"{lab} après"] = fmt(n[1][lab])
                row[f"{lab} écart"] = sfmt(diffs[lab])
        row["Statut"] = status
        table_all.append(row)
        if args.only_changes and status == "identique":
            continue
        table.append(row)

    if args.format == "csv":
        w = csv.DictWriter(sys.stdout, fieldnames=cols, lineterminator="\n")
        w.writeheader()
        w.writerows(table)
    else:
        print(f"Batch Analysis : {len(old)} URL avant, {len(new)} après ; {changed} avec un écart, "
              f"{missing} sans correspondance, {sum(1 for r in table_all if r['Statut'] == 'identique')} identiques.")
        if dup_old or dup_new:
            print(f"Doublons ignorés : {len(dup_old)} avant, {len(dup_new)} après.")
        print()
        print("| " + " | ".join(cols) + " |")
        print("|" + "|".join("---" for _ in cols) + "|")
        for r in table:
            print("| " + " | ".join(str(r[c]).replace("|", "\\|") for c in cols) + " |")
    sys.exit(2 if missing else 0)


if __name__ == "__main__":
    main()
