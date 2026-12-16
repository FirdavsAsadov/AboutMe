#!/usr/bin/env python3
"""Outlier videolarni topish: views / muallif medianasi >= threshold.

Foydalanish: python3 outliers.py sources.csv [--threshold 3] [--min-videos 3] [--top 50]
CSV ustunlari: author,url,views[,date]
"""
import argparse, csv, statistics
from collections import defaultdict


def num(v):
    v = str(v).strip().lower().replace(" ", "").replace(",", ".")
    mult = 1
    for suf, m in (("mln", 1e6), ("m", 1e6), ("тыс", 1e3), ("k", 1e3), ("ming", 1e3)):
        if v.endswith(suf):
            v, mult = v[: -len(suf)], m
            break
    return float(v) * mult


def main():
    p = argparse.ArgumentParser()
    p.add_argument("csv")
    p.add_argument("--threshold", type=float, default=3.0)
    p.add_argument("--min-videos", type=int, default=3, help="medianani hisoblash uchun minimal video soni")
    p.add_argument("--top", type=int, default=50)
    a = p.parse_args()

    rows = list(csv.DictReader(open(a.csv, encoding="utf-8")))
    by = defaultdict(list)
    for r in rows:
        r["_v"] = num(r["views"])
        by[r["author"]].append(r)
    out = []
    for author, vids in by.items():
        if len(vids) < a.min_videos:
            continue
        med = statistics.median(v["_v"] for v in vids) or 1
        out += [(v["_v"] / med, author, v["_v"], med, v["url"]) for v in vids if v["_v"] / med >= a.threshold]
    out.sort(reverse=True)
    print(f"Ko'rib chiqildi: {len(rows)} video, {len(by)} muallif. Tanlandi (≥×{a.threshold:g}): {len(out)}\n")
    print(f"{'×':>6}  {'muallif':<20} {'ko`rish':>10} {'odatiy':>9}  url")
    for ratio, author, v, med, url in out[: a.top]:
        print(f"{ratio:>6.1f}  {author:<20} {v:>10,.0f} {med:>9,.0f}  {url}")


if __name__ == "__main__":
    main()
