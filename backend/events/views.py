from datetime import datetime, timedelta

from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import TimeSlot
from .serializers import TimeSlotSerializer, TimeSlotCreateSerializer


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def slot_list(request):
    week_start = request.query_params.get('week_start')
    category = request.query_params.get('category')

    slots = TimeSlot.objects.select_related('booked_by', 'created_by')

    if week_start:
        try:
            start = datetime.strptime(week_start, '%Y-%m-%d')
            end = start + timedelta(days=7)
            slots = slots.filter(start_time__date__gte=start.date(), start_time__date__lt=end.date())
        except ValueError:
            pass

    if category:
        slots = slots.filter(category=category)

    # regular users only see slots from their preferred categories
    user = request.user
    if not user.is_admin and user.preferences:
        slots = slots.filter(category__in=user.preferences)

    return Response(TimeSlotSerializer(slots, many=True).data)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def slot_create(request):
    if not request.user.is_admin:
        return Response({'detail': 'Admin only'}, status=status.HTTP_403_FORBIDDEN)

    serializer = TimeSlotCreateSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save(created_by=request.user)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def book_slot(request, pk):
    try:
        slot = TimeSlot.objects.get(pk=pk)
    except TimeSlot.DoesNotExist:
        return Response({'detail': 'Slot not found'}, status=status.HTTP_404_NOT_FOUND)

    if slot.booked_by:
        return Response({'detail': 'Slot already booked'}, status=status.HTTP_400_BAD_REQUEST)

    slot.booked_by = request.user
    slot.save()
    return Response(TimeSlotSerializer(slot).data)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def unbook_slot(request, pk):
    try:
        slot = TimeSlot.objects.get(pk=pk)
    except TimeSlot.DoesNotExist:
        return Response({'detail': 'Slot not found'}, status=status.HTTP_404_NOT_FOUND)

    if slot.booked_by != request.user:
        return Response({'detail': 'You have not booked this slot'}, status=status.HTTP_400_BAD_REQUEST)

    slot.booked_by = None
    slot.save()
    return Response({'detail': 'Unbooked successfully'})


# admin only - view all slots with booking info
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def admin_slot_list(request):
    if not request.user.is_admin:
        return Response({'detail': 'Admin only'}, status=status.HTTP_403_FORBIDDEN)

    week_start = request.query_params.get('week_start')
    category = request.query_params.get('category')

    slots = TimeSlot.objects.select_related('booked_by', 'created_by')

    if week_start:
        try:
            start = datetime.strptime(week_start, '%Y-%m-%d')
            end = start + timedelta(days=7)
            slots = slots.filter(start_time__date__gte=start.date(), start_time__date__lt=end.date())
        except ValueError:
            pass

    if category:
        slots = slots.filter(category=category)

    return Response(TimeSlotSerializer(slots, many=True).data)
