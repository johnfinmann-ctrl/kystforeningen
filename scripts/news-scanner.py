#!/usr/bin/env python3
"""
Kystforeningen News Radar – nyhedsscanner v1.0
=================================================
Kører via GitHub Actions hver 2. time.
Skriver resultater til ../news-data.json

AUTOMATISKE KILDER (BEKRÆFTET FUNGERENDE):
  ✓ DinAvis.dk  – HTML-søgning (ingen offentlig API/RSS)
  ✓ Syddjurs.dk – høringsoversigt HTML-søgning
  ✓ Åben Indsigt – aabendagsorden.syddjurs.dk (HTML-søgning, begrænset)

MANUEL BEHANDLING KRÆVET:
  ✗ DinAvis fulde artikelindhold – avisartikler kræver abonnement
  ✗ Aarhus.dk vindmøller Vosnæs – kræver manuel søgning
  ✗ Hjelm Banke og Fjellerup – ingen kendte RSS/API-kilder endnu

DUPLIKATHÅNDTERING:
  - Baseres på URL + titel som nøgle
  - Eksisterende skjulte artikler bevares
"""

import json, re, hashlib, sys
from datetime import datetime, timezone
from pathlib import Path
import requests
from bs4 import BeautifulSoup

# ── Stier ──────────────────────────────────────────────────────────────
ROOT   = Path(__file__).parent.parent
DATA   = ROOT / "news-data.json"

# ── Nøgleord per sag ───────────────────────────────────────────────────
SAG_NOGLEORD = {
    "draby": [
        "dråby", "draaby", "lokalplan 474", "sommerhuse ebeltoft",
        "sommerhusområde dråby"
    ],
    "vosnaes": [
        "vosnæs", "vosnaes", "vindmøller vosnæs", "vindmøller ved vosnæs",
        "vosnæs strand"
    ],
    "grobund": [
        "grobund", "ålerne", "aalerne", "kaarsbergsvej", "grobund landsby",
        "planklagenævnet grobund"
    ],
    "hjelm": [
        "hjelm banke", "hjelm", "nationalpark djursland hjelm"
    ],
    "fjellerup": [
        "fjellerup strand", "fjellerup", "fjellerup havn"
    ]
}

HEADERS = {
    "User-Agent": "KystforeningenDjursland-NewsRadar/1.0 "
                  "(https://kystforeningendjursland.dk; info@kystforeningendj.dk)"
}

def gen_id(url: str, titel: str) -> str:
    """Generer en stabil unik ID baseret på URL + titel."""
    raw = (url + "|" + titel).lower().strip()
    return hashlib.md5(raw.encode()).hexdigest()[:12]

def detect_sag(tekst: str) -> str:
    """Find hvilken sag en artikel tilhører ud fra teksten."""
    tekst_lower = tekst.lower()
    for sag, ord in SAG_NOGLEORD.items():
        for o in ord:
            if o in tekst_lower:
                return sag
    return "generelt"

def klassificer_type(kilde: str, url: str, titel: str) -> str:
    """Klassificer artikel-type."""
    if "debat" in url or "debat" in titel.lower():
        return "debat"
    if any(x in url for x in ["dagsorden", "referat", "hoeringer", "afgoerelse"]):
        return "officiel"
    if "aabendagsorden" in url:
        return "aktindsigt"
    return "artikel"

def load_data() -> dict:
    """Indlæs eksisterende news-data.json eller opret tom struktur."""
    if DATA.exists():
        try:
            with open(DATA, encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            pass
    return {
        "_meta": {
            "version": "1.0",
            "beskrivelse": "Kystforeningen News Radar",
            "sidst_tjekket": None,
            "sidst_opdateret": None,
            "naeste_tjek": None
        },
        "nyheder": []
    }

def save_data(data: dict):
    """Gem news-data.json med pæn formatering."""
    with open(DATA, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    print(f"  Gemt: {DATA}")

def get_html(url: str, timeout: int = 15) -> BeautifulSoup | None:
    """Hent HTML og returner BeautifulSoup-objekt. None ved fejl."""
    try:
        r = requests.get(url, headers=HEADERS, timeout=timeout)
        r.raise_for_status()
        return BeautifulSoup(r.text, "lxml")
    except Exception as e:
        print(f"  ⚠ Fejl ved {url}: {e}", file=sys.stderr)
        return None

# ── Kilde 1: DinAvis – søgning per nøgleord ───────────────────────────
def scan_dinavis() -> list[dict]:
    """
    Søger dinavis.dk for hver sags nøgleord.
    DinAvis har ingen offentlig RSS/API – vi søger via HTML-søgesiden.
    Bemærk: Fulde artikler kræver abonnement. Vi henter kun titel + dato + link.
    """
    resultater = []
    base_url = "https://dinavis.dk/soeg/?q={q}&s=newest"

    soeg_termer = {
        "draby":   ["lokalplan 474 sommerhuse", "dråby strand"],
        "vosnaes": ["vosnæs vindmøller"],
        "grobund": ["grobund kaarsbergsvej", "grobund planklagenævnet"],
        "hjelm":   ["hjelm banke djursland"],
        "fjellerup": ["fjellerup strand"]
    }

    for sag, termer in soeg_termer.items():
        for term in termer:
            url = base_url.format(q=requests.utils.quote(term))
            soup = get_html(url)
            if not soup:
                continue
            # DinAvis søgeresultater: artiklerne er typisk i <article> eller .search-result
            artikler = soup.find_all("article", limit=5)
            if not artikler:
                # Prøv alternativt selector
                artikler = soup.select(".search-result, .teaser, .article-teaser")[:5]

            for art in artikler:
                # Find link
                a_tag = art.find("a", href=True)
                if not a_tag:
                    continue
                href = a_tag["href"]
                if not href.startswith("http"):
                    href = "https://dinavis.dk" + href

                # Find titel
                titel_el = art.find(["h2", "h3", "h4"]) or a_tag
                titel = titel_el.get_text(strip=True)
                if not titel or len(titel) < 10:
                    continue

                # Find dato
                dato_el = art.find(["time", ".date", ".artikel-dato"])
                dato_str = dato_el.get("datetime", dato_el.get_text(strip=True) if dato_el else "") if dato_el else ""

                # Tjek relevans
                if not any(k in (titel + " " + term).lower()
                          for k in SAG_NOGLEORD.get(sag, [])):
                    continue

                resultater.append({
                    "id":      gen_id(href, titel),
                    "kilde":   "Din Avis",
                    "sag":     sag,
                    "type":    klassificer_type("dinavis", href, titel),
                    "titel":   titel,
                    "url":     href,
                    "dato":    dato_str[:10] if dato_str else None,
                    "beskr":   f"Artikel fra Din Avis om {sag.replace('draby','Dråby').replace('vosnaes','Vosnæs').replace('grobund','Grobund').replace('hjelm','Hjelm Banke').replace('fjellerup','Fjellerup Strand')}.",
                    "skjult":  False,
                    "fundet":  datetime.now(timezone.utc).isoformat()
                })

    print(f"  DinAvis: {len(resultater)} potentielle resultater")
    return resultater

# ── Kilde 2: Syddjurs Kommune – høringer og dagsordener ───────────────
def scan_syddjurs_hoeringer() -> list[dict]:
    """
    Søger 2025.syddjurs.dk/da/hoeringer-og-afgoerelser/ for aktive høringer.
    URL-mønster baseret på kendte sider.
    """
    resultater = []

    urls = [
        ("https://2025.syddjurs.dk/da/hoeringer-og-afgoerelser/oversigt/", "høringsoversigt"),
    ]

    noegleord_alle = []
    for ord_liste in SAG_NOGLEORD.values():
        noegleord_alle.extend(ord_liste)

    for url, beskrivelse in urls:
        soup = get_html(url)
        if not soup:
            continue

        # Find alle links på høringssiden
        links = soup.find_all("a", href=True)
        for a in links:
            href = a["href"]
            if not href.startswith("http"):
                href = "https://2025.syddjurs.dk" + href
            titel = a.get_text(strip=True)
            if len(titel) < 10:
                continue

            # Tjek om linket handler om vores sager
            samlet = (titel + " " + href).lower()
            sag = detect_sag(samlet)
            if sag == "generelt":
                continue

            resultater.append({
                "id":      gen_id(href, titel),
                "kilde":   "Syddjurs Kommune",
                "sag":     sag,
                "type":    "officiel",
                "titel":   titel,
                "url":     href,
                "dato":    None,
                "beskr":   f"Officielt dokument fra Syddjurs Kommune om {sag}.",
                "skjult":  False,
                "fundet":  datetime.now(timezone.utc).isoformat()
            })

    print(f"  Syddjurs høringer: {len(resultater)} potentielle resultater")
    return resultater

# ── Kilde 3: Åben Indsigt (aabendagsorden.syddjurs.dk) ────────────────
def scan_aaben_indsigt() -> list[dict]:
    """
    Søger aabendagsorden.syddjurs.dk for aktindsigter om vores sager.
    Portalen har ingen RSS/API – HTML-søgning.
    BEMÆRK: Mange dokumenter kræver login eller er kun søgbare via portal-UI.
    Status: Delvist automatisk – kan finde offentliggjorte dokumenter.
    """
    resultater = []

    søge_url = "https://aabendagsorden.syddjurs.dk/searchresult?q={q}"

    for sag, termer in SAG_NOGLEORD.items():
        for term in termer[:2]:  # Max 2 termer per sag for at undgå rate-limiting
            url = søge_url.format(q=requests.utils.quote(term))
            soup = get_html(url)
            if not soup:
                continue

            # Find søgeresultater
            resultater_els = soup.select(".search-result, .case-item, article, .document-item")[:3]
            for el in resultater_els:
                a_tag = el.find("a", href=True)
                if not a_tag:
                    continue
                href = a_tag["href"]
                if not href.startswith("http"):
                    href = "https://aabendagsorden.syddjurs.dk" + href
                titel = el.get_text(strip=True)[:120]
                if len(titel) < 10:
                    continue

                resultater.append({
                    "id":      gen_id(href, titel),
                    "kilde":   "Åben Indsigt",
                    "sag":     sag,
                    "type":    "aktindsigt",
                    "titel":   titel,
                    "url":     href,
                    "dato":    None,
                    "beskr":   f"Dokument fra Syddjurs Kommunes aktinsigtsportal om {sag}.",
                    "skjult":  False,
                    "fundet":  datetime.now(timezone.utc).isoformat()
                })

    print(f"  Åben Indsigt: {len(resultater)} potentielle resultater")
    return resultater

# ── Kilde 4: DR Nyheder – søgning ─────────────────────────────────────
def scan_dr() -> list[dict]:
    """
    Søger dr.dk/nyheder for artikler om vores sager.
    DR har ingen RSS per søgning – bruger søgesiden.
    """
    resultater = []
    dr_søg = "https://www.dr.dk/nyheder/soeg?query={q}"

    termer = [
        ("grobund", "grobund djursland"),
        ("vosnaes", "vosnæs vindmøller"),
        ("draby", "dråby sommerhuse"),
    ]

    for sag, term in termer:
        url = dr_søg.format(q=requests.utils.quote(term))
        soup = get_html(url)
        if not soup:
            continue

        artikler = soup.select("article, .dre-teaser")[:3]
        for art in artikler:
            a_tag = art.find("a", href=True)
            if not a_tag:
                continue
            href = a_tag["href"]
            if not href.startswith("http"):
                href = "https://www.dr.dk" + href
            titel_el = art.find(["h2", "h3", "h4"]) or a_tag
            titel = titel_el.get_text(strip=True)
            if len(titel) < 10:
                continue

            samlet = (titel + " " + href).lower()
            if not any(k in samlet for k in SAG_NOGLEORD.get(sag, [])):
                continue

            dato_el = art.find("time")
            dato_str = dato_el.get("datetime", "")[:10] if dato_el else None

            resultater.append({
                "id":      gen_id(href, titel),
                "kilde":   "DR Nyheder",
                "sag":     sag,
                "type":    "artikel",
                "titel":   titel,
                "url":     href,
                "dato":    dato_str,
                "beskr":   f"Artikel fra DR Nyheder om {sag}.",
                "skjult":  False,
                "fundet":  datetime.now(timezone.utc).isoformat()
            })

    print(f"  DR Nyheder: {len(resultater)} potentielle resultater")
    return resultater

# ── Duplikat-filtrering ────────────────────────────────────────────────
def merge_nyheder(eksisterende: list[dict], nye: list[dict]) -> tuple[list[dict], int]:
    """
    Flet nye nyheder ind i eksisterende liste.
    - Bevar skjulte artikler (skjult=True) uberørte
    - Undgå dubletter baseret på ID
    - Sorter: nyeste dato øverst, derefter fundne
    Returnerer (merged_liste, antal_nye).
    """
    eks_ids = {n["id"] for n in eksisterende}
    antal_nye = 0

    for nyhed in nye:
        if nyhed["id"] not in eks_ids:
            eksisterende.append(nyhed)
            eks_ids.add(nyhed["id"])
            antal_nye += 1

    # Sorter: artikler med dato øverst, derefter fundet-tidspunkt
    def sorter_noegle(n):
        dato = n.get("dato") or "0000-00-00"
        fundet = n.get("fundet") or "0000-00-00"
        return (dato, fundet)

    eksisterende.sort(key=sorter_noegle, reverse=True)
    return eksisterende, antal_nye

# ── Hovedprogram ───────────────────────────────────────────────────────
def main():
    nu = datetime.now(timezone.utc)
    print(f"\n{'='*55}")
    print(f"Kystforeningen News Radar – {nu.strftime('%Y-%m-%d %H:%M UTC')}")
    print(f"{'='*55}")

    # Indlæs eksisterende data
    data = load_data()
    eksisterende = data.get("nyheder", [])
    print(f"  Eksisterende nyheder: {len(eksisterende)}")

    # Scan alle kilder
    print("\n📡 Scanner kilder...")
    alle_nye = []

    print("→ DinAvis.dk")
    alle_nye.extend(scan_dinavis())

    print("→ Syddjurs Kommune – høringer")
    alle_nye.extend(scan_syddjurs_hoeringer())

    print("→ Åben Indsigt")
    alle_nye.extend(scan_aaben_indsigt())

    print("→ DR Nyheder")
    alle_nye.extend(scan_dr())

    print(f"\n  Fundet i alt: {len(alle_nye)} potentielle nyheder")

    # Flet og dedupliker
    merged, antal_nye = merge_nyheder(eksisterende, alle_nye)
    print(f"  Heraf nye (ikke set før): {antal_nye}")

    # Opdater metadata
    data["nyheder"] = merged
    data["_meta"]["sidst_tjekket"]  = nu.isoformat()
    data["_meta"]["sidst_opdateret"] = nu.isoformat() if antal_nye > 0 else data["_meta"].get("sidst_opdateret")
    data["_meta"]["naeste_tjek"]    = None  # Sættes af næste kørsel

    # Gem
    save_data(data)

    print(f"\n✓ Færdig. {antal_nye} nye nyheder tilføjet.")
    print(f"  Total: {len(merged)} nyheder i arkivet.")
    print()

    # Exit-kode: 0 = OK (GitHub Actions markerer som success)
    sys.exit(0)

if __name__ == "__main__":
    main()
