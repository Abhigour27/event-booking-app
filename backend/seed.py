"""
Run this once to create demo users and sample slots:
  python seed.py
"""
import os
import django
from datetime import datetime, timedelta, timezone

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from accounts.models import User
from events.models import TimeSlot

# create users
admin, _ = User.objects.get_or_create(username='admin', defaults={'is_admin': True, 'email': 'admin@demo.com'})
admin.set_password('admin123')
admin.save()

user1, _ = User.objects.get_or_create(username='alice', defaults={'email': 'alice@demo.com', 'preferences': ['Cat 1', 'Cat 2']})
user1.set_password('alice123')
user1.save()

user2, _ = User.objects.get_or_create(username='bob', defaults={'email': 'bob@demo.com', 'preferences': ['Cat 2', 'Cat 3']})
user2.set_password('bob123')
user2.save()

# create slots for current week
today = datetime.now(tz=timezone.utc).replace(hour=0, minute=0, second=0, microsecond=0)
monday = today - timedelta(days=today.weekday())

slots_data = [
    ('Cat 1', 'Morning Standup',     monday,             9, 10),
    ('Cat 2', 'Design Review',       monday,             14, 15),
    ('Cat 1', 'Sprint Planning',     monday + timedelta(days=1), 10, 11),
    ('Cat 3', 'Tech Talk',           monday + timedelta(days=1), 15, 16),
    ('Cat 2', 'UX Workshop',         monday + timedelta(days=2), 11, 12),
    ('Cat 1', 'Code Review',         monday + timedelta(days=3), 9, 10),
    ('Cat 3', 'Knowledge Share',     monday + timedelta(days=3), 16, 17),
    ('Cat 2', 'Product Demo',        monday + timedelta(days=4), 14, 15),
]

for cat, title, day, sh, eh in slots_data:
    start = day.replace(hour=sh)
    end = day.replace(hour=eh)
    TimeSlot.objects.get_or_create(
        title=title, category=cat, start_time=start, end_time=end,
        defaults={'created_by': admin}
    )

print("Seed done!")
print("  admin / admin123  (admin user)")
print("  alice / alice123  (prefers Cat 1, Cat 2)")
print("  bob   / bob123    (prefers Cat 2, Cat 3)")
