from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import AboutUs, TeamMember, PastEvent
from .serializers import AboutUsSerializer, TeamMemberSerializer, PastEventSerializer


@api_view(['GET'])
def about_us(request):
    obj = AboutUs.objects.first()
    if not obj:
        return Response({'description': ''})
    return Response(AboutUsSerializer(obj).data)


@api_view(['GET'])
def team_members(request):
    members = TeamMember.objects.all()
    return Response(TeamMemberSerializer(members, many=True).data)


@api_view(['GET'])
def past_events(request):
    events = PastEvent.objects.all()
    return Response(PastEventSerializer(events, many=True).data)