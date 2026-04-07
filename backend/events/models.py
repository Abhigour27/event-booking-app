from django.db import models
from django.conf import settings


CATEGORY_CHOICES = [
    ('Cat 1', 'Cat 1'),
    ('Cat 2', 'Cat 2'),
    ('Cat 3', 'Cat 3'),
]


class TimeSlot(models.Model):
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES)
    title = models.CharField(max_length=100)
    start_time = models.DateTimeField()
    end_time = models.DateTimeField()
    booked_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name='bookings'
    )
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='created_slots'
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.title} ({self.category}) - {self.start_time.strftime('%d %b %Y %H:%M')}"

    class Meta:
        ordering = ['start_time']
