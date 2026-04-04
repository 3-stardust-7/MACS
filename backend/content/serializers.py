from rest_framework import serializers
from .models import AboutUs, TeamMember, PastEvent


class AboutUsSerializer(serializers.ModelSerializer):
    class Meta:
        model = AboutUs
        fields = ['description', 'updated_at']


class TeamMemberSerializer(serializers.ModelSerializer):
    class Meta:
        model = TeamMember
        fields = ['id', 'name', 'position', 'photo', 'order']


class PastEventSerializer(serializers.ModelSerializer):
    class Meta:
        model = PastEvent
        fields = ['id', 'title', 'description', 'date', 'image']