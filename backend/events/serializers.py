from rest_framework import serializers
from .models import TimeSlot


class TimeSlotSerializer(serializers.ModelSerializer):
    booked_by_username = serializers.CharField(source='booked_by.username', read_only=True, default=None)
    is_booked = serializers.SerializerMethodField()

    class Meta:
        model = TimeSlot
        fields = [
            'id', 'category', 'title', 'start_time', 'end_time',
            'is_booked', 'booked_by', 'booked_by_username', 'created_by'
        ]
        read_only_fields = ['booked_by', 'created_by']

    def get_is_booked(self, obj):
        return obj.booked_by is not None


class TimeSlotCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = TimeSlot
        fields = ['id', 'category', 'title', 'start_time', 'end_time']

    def validate(self, data):
        if data['end_time'] <= data['start_time']:
            raise serializers.ValidationError("end_time must be after start_time")
        return data
