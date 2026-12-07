"""Run `python validate.py` before uploading. Checks JSON syntax, section ids, and image paths."""
import json, pathlib
d = pathlib.Path(__file__).parent / "site"
brand = json.loads((d / "assets/data/brand.json").read_text("utf-8"))
tools = json.loads((d / "assets/data/tools.json").read_text("utf-8"))
json.loads((d / "assets/data/home.json").read_text("utf-8"))
ids = {s["id"] for s in brand["sections"]}
for s in brand["sections"]:
    if not (d / s["page"]).exists(): print(f"missing page: {s['page']} (copy blender.html, change data-section)")
for t in tools:
    for s in t["sections"]:
        if s not in ids: print(f"{t['name']}: unknown section '{s}'")
    if t.get("image") and not (d / t["image"]).exists(): print(f"{t['name']}: image not found {t['image']} (placeholder will show)")
    if not (t.get("gumroad") or t.get("itchio")): print(f"{t['name']}: no store link")
print("checked", len(tools), "tools")
