#!/usr/bin/python3
"""Real Ontario grid data for the portfolio page labs/ontario-grid.

Downloads two public IESO reports (hourly demand, hourly output by fuel), checks them,
and writes labs/ontario-grid/data.js. The daily job runs this once a day.
"""
import csv
import io
import json
import subprocess
import sys
import tempfile
import time
import xml.etree.ElementTree as ET
from datetime import date, datetime, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent
HOME = (ROOT / "portfolio").is_dir()                 # on my computer the page is in a folder below this script; on GitHub it is next to it
OUT = ROOT / "portfolio/labs/ontario-grid/data.js" if HOME else ROOT / "data.js"
CACHE = ROOT / "work/ieso" if HOME else Path(tempfile.gettempdir()) / "ieso"
BASE = "https://reports-public.ieso.ca/public/"
NS = "{http://www.ieso.ca/schema}"
FUELS = ["NUCLEAR", "GAS", "HYDRO", "SOLAR", "WIND", "OTHER"]       # small sources go into OTHER


def download(path):
    """One file. After a broken download it starts again with an empty file, so that no half is kept."""
    for wait in (5, 30, 0):
        r = subprocess.run(["/usr/bin/curl", "-sSf", "-m", "240", BASE + path], stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        if not r.returncode and r.stdout.strip() and (path[-4:] != ".xml" or r.stdout.rstrip()[-1:] == b">"):
            return r.stdout
        time.sleep(wait)
    raise RuntimeError("IESO download failed: " + (r.stderr.decode()[-200:] or "the file is not complete"))


def old_year(path):
    """A finished year does not change, so keep one copy."""
    CACHE.mkdir(parents=True, exist_ok=True)
    f = CACHE / path.split("/")[-1]
    if not f.exists():
        f.write_bytes(download(path))
    return f.read_bytes()


def demand(raw):
    """{day: 24 numbers in MW}. A missing hour stays None."""
    days = {}
    for r in csv.reader(io.StringIO(raw.decode())):
        if len(r) == 4 and r[0][:2] == "20":
            days.setdefault(r[0], [None] * 24)[int(r[1]) - 1] = int(r[3])
    return days


def fuels(raw):
    """{day: {fuel: 24 numbers in MW}}"""
    days = {}
    for d in ET.fromstring(raw).iter(NS + "DailyData"):
        one = {f: [0] * 24 for f in FUELS}
        for h in d.iter(NS + "HourlyData"):
            i = int(h.find(NS + "Hour").text) - 1
            for f in h.iter(NS + "FuelTotal"):
                o, name = f.find(".//" + NS + "Output"), f.find(NS + "Fuel").text
                one[name if name in FUELS else "OTHER"][i] += int(o.text) if o is not None and o.text else 0
        days[d.find(NS + "Day").text] = one
    return days


def build(year=2025):
    dem = demand(old_year("Demand/PUB_Demand_%d.csv" % year))
    fuel = fuels(old_year("GenOutputbyFuelHourly/PUB_GenOutputbyFuelHourly_%d.xml" % year))
    names = sorted(dem)
    if len(names) not in (365, 366) or len(fuel) != len(names):
        raise RuntimeError("the %d data is not complete" % year)
    full = [(v, d, h) for d in names for h, v in enumerate(dem[d]) if v is not None]
    if not all(5000 < v < 40000 for v, _, _ in full):
        raise RuntimeError("a demand number is not possible")
    total = {f: sum(sum(fuel[d][f]) for d in names) for f in FUELS}
    top, low = max(full), min(full)
    windy = max(names, key=lambda d: sum(fuel[d]["WIND"]))
    calm = min(names, key=lambda d: sum(fuel[d]["WIND"]))
    pick = lambda d, t: {"day": d, "title": t, "demand": dem[d], "fuel": fuel[d]}
    # the last seven complete days of this year
    now = datetime.utcnow() - timedelta(hours=5)                    # IESO uses Eastern Standard Time all year
    dn, fn = {}, {}
    for y in sorted({now.year, (now - timedelta(days=9)).year}):
        dn.update(demand(download("Demand/PUB_Demand_%d.csv" % y)))
        fn.update(fuels(download("GenOutputbyFuelHourly/PUB_GenOutputbyFuelHourly_%d.xml" % y)))
    week = [d for d in sorted(set(dn) & set(fn)) if None not in dn[d] and all(sum(fn[d][f][h] for f in FUELS) > 3000 for h in range(24)) and d < str(now.date())][-7:]
    if len(week) < 7 or date.fromisoformat(week[-1]) < now.date() - timedelta(days=5):
        raise RuntimeError("the newest IESO data is too old")
    data = {"year": year, "start": names[0], "demand": [dem[d] for d in names], "total": total, "peak": top, "low": low,
            "days": [pick(top[1], "Highest demand"), pick(low[1], "Lowest demand"), pick(windy, "Most wind"), pick(calm, "Least wind")],
            "week": [{"day": d, "demand": dn[d], "fuel": fn[d]} for d in week]}
    OUT.write_text("// Made by grid_data.py from public IESO reports. Copyright (c) 2004-2026 Independent Electricity System Operator, all rights reserved.\n"
                   "// This information is subject to the Terms of Use set out in the IESO's website (www.ieso.ca).\nwindow.GRID=" + json.dumps(data, separators=(",", ":")) + ";\n")
    return "%s to %s" % (week[0], week[-1])


if __name__ == "__main__":
    print(build(), OUT.stat().st_size, file=sys.stdout)
