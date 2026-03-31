from django.http import HttpResponse

def home(request):
    return HttpResponse("Hello! Your Django backend is running.")