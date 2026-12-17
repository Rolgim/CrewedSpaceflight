#!/usr/bin/env python3
"""Portraits de la page « Astronautes », depuis Wikimedia Commons, sous licence libre seulement.

Lit src/data-astronauts.js (id, wp, photo facultatif). Pour chaque personne :
  1. lit l'infobox de l'article de Wikipédia en anglais (wp) : image, temps dans l'espace, missions ;
  2. prend le fichier « photo » s'il est donné, sinon l'image de l'infobox ;
  3. lit sa licence sur Commons (extmetadata de l'API) et ne le télécharge que si elle est libre :
     domaine public, CC0, CC BY ou CC BY-SA (jamais NC ni ND, jamais « fair use ») ; un portrait écarté à la relecture
     (champ nophoto du registre, avec sa raison) n'est pas téléchargé ;
  4. enregistre une vignette (largeur 240 px, JPEG) dans data/astro-<id>.jpg.
Écrit data/astronautes.json (auteur, licence, page de chaque portrait ; lu par la page et par tools/credits.js)
et tools/data/astronautes-verif.md (valeurs des infobox, à comparer au registre ; licences refusées).
Le bac à sable de Claude n'atteint pas Wikimedia : le workflow « Portraits » lance ce script sur GitHub."""
import os, re, io, json, html, datetime, requests
from PIL import Image

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
S = requests.Session(); S.headers["User-Agent"] = "crewedspaceflight-data/1.0 (+https://github.com/Rolgim/CrewedSpaceflight)"
WP_API, COM_API = "https://en.wikipedia.org/w/api.php", "https://commons.wikimedia.org/w/api.php"
src = open(os.path.join(ROOT, "src", "data-astronauts.js"), encoding="utf-8").read()
people = []
for line in src.splitlines():
    m = re.match(r"\s*\{ id:'([\w-]+)', wp:'([^']+)'", line)
    if m:
        ph, no = re.search(r"\bphoto:'([^']+)'", line), re.search(r"nophoto:'([^']+)'", line)
        people.append({"id": m.group(1), "wp": m.group(2), "photo": ph.group(1) if ph else None, "no": no.group(1) if no else None,
                       "credit": (re.search(r"pcredit:'([^']+)'", line) or [None, None])[1]})

FREE = re.compile(r"^(public domain|pd\b|pd-|cc0|cc[ -]by(-sa)?[ -]\d)", re.I)
def strip(s): return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", s or ""))).strip()
def field(txt, name):
    m = re.search(r"\|\s*" + name + r"\s*=\s*(.+)", txt)
    return m.group(1).strip() if m else ""
def wikitext(title):
    r = S.get(WP_API, params={"action": "query", "prop": "revisions", "rvprop": "content", "rvsection": 0, "format": "json", "formatversion": 2, "redirects": 1, "titles": title.replace("_", " ")}, timeout=60)
    p = r.json()["query"]["pages"][0]
    return p["revisions"][0]["content"] if "revisions" in p else ""
def missions(txt):
    m = re.search(r"\|\s*mission\s*=(.*?)(?:\n\s*\|\s*insignia|\n\s*\|\s*retired|\n\s*\|\s*awards|\n\}\})", txt, re.S)
    return ", ".join(re.sub(r"\|[^\]]*", "", x) for x in re.findall(r"\[\[([^\]]+)\]\]", m.group(1))) if m else ""

out = {"source": "Wikimedia Commons (licence lue dans l'API, extmetadata)", "fetched": datetime.date.today().isoformat(), "items": {}}
rep = ["# Vérification de la page Astronautes", "", "Généré le " + out["fetched"] + " par tools/data/fetch_portraits.py (workflow « Portraits »). Valeurs de l'infobox de chaque article de Wikipédia (en anglais), à comparer à src/data-astronauts.js.", "",
       "| id | temps dans l'espace (infobox) | missions (infobox) | fichier | licence | statut |", "|---|---|---|---|---|---|"]
for p in people:
    txt, tis, mis, fname, lic, status = "", "", "", p["photo"] or "", "", ""
    try:
        txt = wikitext(p["wp"])
        tis = re.sub(r"<ref.*?(</ref>|/>)", "", field(txt, "time_in_space")).replace("&nbsp;", " ").replace("{{nbsp}}", " ")
        mis = missions(txt)
        if not fname: fname = field(txt, "image")
        if not fname: raise ValueError("pas d'image dans l'infobox")
        r = S.get(COM_API, params={"action": "query", "titles": "File:" + fname, "prop": "imageinfo", "iiprop": "url|extmetadata|size", "iiurlwidth": 240, "format": "json", "formatversion": 2}, timeout=60)
        pg = r.json()["query"]["pages"][0]
        if "imageinfo" not in pg: raise ValueError("fichier absent de Commons (peut-être local à Wikipédia, donc non libre)")
        ii = pg["imageinfo"][0]; md = ii.get("extmetadata", {})
        g = lambda k: strip((md.get(k) or {}).get("value", ""))
        lic = g("LicenseShortName")
        if p["no"]: status = "écarté à la relecture : " + p["no"]; raise ValueError(p["no"])
        if not FREE.search(lic) or re.search(r"\b(NC|ND)\b|fair use|non-free", lic + " " + g("UsageTerms"), re.I):
            status = "refusée (licence non libre)"; raise ValueError(lic)
        img = Image.open(io.BytesIO(S.get(ii["thumburl"], timeout=120).content)).convert("RGB")
        if img.width > 240: img = img.resize((240, round(img.height * 240 / img.width)), Image.LANCZOS)
        img.save(os.path.join(ROOT, "data", "astro-" + p["id"] + ".jpg"), "JPEG", quality=82)
        artist = p["credit"] or g("Artist") or g("Credit") or "auteur non indiqué"
        out["items"][p["id"]] = {"file": "data/astro-" + p["id"] + ".jpg", "title": "File:" + fname.replace("_", " "), "page": ii["descriptionurl"],
            "credit": artist[:160], "license": lic, "license_url": g("LicenseUrl") or None, "attribution_required": g("AttributionRequired"),
            "restrictions": g("Restrictions"), "w": img.width, "h": img.height, "status": "ok"}
        status = "ok"
        print("OK ", p["id"], lic, "|", artist[:60])
    except Exception as e:
        status = status or "échec : " + str(e)[:120]
        out["items"][p["id"]] = {"title": "File:" + fname if fname else None, "license": lic or None, "status": status}
        old = os.path.join(ROOT, "data", "astro-" + p["id"] + ".jpg")
        if os.path.exists(old): os.remove(old)
        print("NON", p["id"], status)
    rep.append("| %s | %s | %s | %s | %s | %s |" % (p["id"], tis or "—", mis or "—", fname or "—", lic or "—", status))
json.dump(out, open(os.path.join(ROOT, "data", "astronautes.json"), "w", encoding="utf-8"), indent=1, ensure_ascii=False)
open(os.path.join(ROOT, "tools", "data", "astronautes-verif.md"), "w", encoding="utf-8").write("\n".join(rep) + "\n")
