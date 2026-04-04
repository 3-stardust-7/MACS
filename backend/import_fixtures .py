"""
Run this from your backend folder (with venv active) after migrate:
    python import_fixtures.py

Loads ALL data + images from content_data.json into the local database.
"""

import django, os, json, base64

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "macs.settings")
django.setup()

from django.core.files.base import ContentFile
from content.models import AboutUs, TeamMember, PastEvent


with open("content_data.json", "r") as f:
    data = json.load(f)


# ── About ──────────────────────────────────────────────────────────────────
AboutUs.objects.all().delete()
for item in data["about"]:
    AboutUs.objects.create(description=item["description"])
print(f"✅ Loaded {len(data['about'])} about entry")


# ── Team ───────────────────────────────────────────────────────────────────
TeamMember.objects.all().delete()
for item in data["team"]:
    member = TeamMember(
        name=item["name"],
        position=item["position"],
        order=item["order"],
    )
    if item.get("photo_base64") and item.get("photo_filename"):
        img_bytes = base64.b64decode(item["photo_base64"])
        member.photo.save(item["photo_filename"], ContentFile(img_bytes), save=False)
    member.save()
print(f"✅ Loaded {len(data['team'])} team members")


# ── Events ─────────────────────────────────────────────────────────────────
PastEvent.objects.all().delete()
for item in data["events"]:
    event = PastEvent(
        title=item["title"],
        description=item["description"],
        date=item["date"],
    )
    if item.get("image_base64") and item.get("image_filename"):
        img_bytes = base64.b64decode(item["image_base64"])
        event.image.save(item["image_filename"], ContentFile(img_bytes), save=False)
    event.save()
print(f"✅ Loaded {len(data['events'])} events")

print("\n🎉 All done! Run the server and check /admin to verify.")