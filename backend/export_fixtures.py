"""
Run this from your backend folder (with venv active):
    python export_fixtures.py

It creates content_data.json with ALL data + images embedded as base64.
Anyone cloning just runs: python import_fixtures.py
"""

import django, os, json, base64

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "macs.settings")
django.setup()

from content.models import AboutUs, TeamMember, PastEvent


def encode_image(field):
    """Read an ImageField and return base64 string, or None if no image."""
    if not field or not field.name:
        return None, None
    try:
        with field.open("rb") as f:
            data = base64.b64encode(f.read()).decode("utf-8")
        return data, os.path.basename(field.name)
    except Exception as e:
        print(f"  Warning: could not read {field.name}: {e}")
        return None, None


output = {
    "about": [],
    "team": [],
    "events": [],
}

# ── About ──────────────────────────────────────────────────────────────────
for obj in AboutUs.objects.all():
    output["about"].append({"description": obj.description})

# ── Team ───────────────────────────────────────────────────────────────────
for obj in TeamMember.objects.all():
    img_b64, img_name = encode_image(obj.photo)
    output["team"].append({
        "name": obj.name,
        "position": obj.position,
        "order": obj.order,
        "photo_filename": img_name,
        "photo_base64": img_b64,
    })

# ── Events ─────────────────────────────────────────────────────────────────
for obj in PastEvent.objects.all():
    img_b64, img_name = encode_image(obj.image)
    output["events"].append({
        "title": obj.title,
        "description": obj.description,
        "date": str(obj.date),
        "image_filename": img_name,
        "image_base64": img_b64,
    })

with open("content_data.json", "w") as f:
    json.dump(output, f, indent=2)

print(f"✅ Exported:")
print(f"   {len(output['about'])} about entry")
print(f"   {len(output['team'])} team members")
print(f"   {len(output['events'])} events")
print(f"   Saved to content_data.json")