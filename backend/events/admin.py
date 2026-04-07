from django.contrib import admin
from .models import TimeSlot


@admin.register(TimeSlot)
class TimeSlotAdmin(admin.ModelAdmin):
    list_display = ['title', 'category', 'start_time', 'end_time', 'booked_by']
    list_filter = ['category']
