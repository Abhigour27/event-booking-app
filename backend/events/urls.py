from django.urls import path
from . import views

urlpatterns = [
    path('slots/', views.slot_list),
    path('slots/create/', views.slot_create),
    path('slots/<int:pk>/book/', views.book_slot),
    path('slots/<int:pk>/unbook/', views.unbook_slot),
    path('admin/slots/', views.admin_slot_list),
]
