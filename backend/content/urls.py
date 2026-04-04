from django.urls import path
from . import views

urlpatterns = [
    path('about/', views.about_us),
    path('team/', views.team_members),
    path('events/', views.past_events),
]