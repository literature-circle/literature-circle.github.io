#!/usr/bin/env python3
"""Reads siteUrl from site.config.json and members/roles from team.json, writes assets/qr.svg, assets/qr.png, assets/team.js and print.html.
Run:  pip install segno  &&  python3 build.py
"""
import json, io, pathlib, segno
root = pathlib.Path(__file__).parent
url = json.loads((root/"site.config.json").read_text(encoding="utf-8"))["siteUrl"]
qr = segno.make(url, error="h", micro=False)
buf = io.BytesIO()
qr.save(buf, kind="svg", scale=1, border=2, dark="#000000", light="#ffffff", xmldecl=False, svgns=True, omitsize=True, nl=False)
svg = buf.getvalue().decode()
(root/"assets/qr.svg").write_text(svg, encoding="utf-8")
qr.save(root/"assets/qr.png", scale=24, border=2)
inline = svg.replace('<svg ', '<svg class="qr" ', 1)
team = json.loads((root/"team.json").read_text(encoding="utf-8"))
team_json = json.dumps(team, ensure_ascii=False)
(root/"assets/team.js").write_text("window.TEAM="+team_json+";", encoding="utf-8")
tpl = (root/"print.template.html").read_text(encoding="utf-8")
(root/"print.html").write_text(tpl.replace("{{QR_SVG}}", inline).replace("{{SITE_URL}}", url).replace("{{TEAM_JSON}}", team_json), encoding="utf-8")
for v in ("a","b"):
    t2 = (root/f"print-{v}.template.html").read_text(encoding="utf-8")
    (root/f"print-{v}.html").write_text(t2.replace("{{QR_SVG}}", inline).replace("{{SITE_URL}}", url).replace("{{TEAM_JSON}}", team_json), encoding="utf-8")
print("built for", url)
