from django.contrib import admin
from .models import AboutUs, TeamMember, PastEvent


@admin.register(AboutUs)
class AboutUsAdmin(admin.ModelAdmin):
    # Shows the description field as a big text area
    fields = ['description']

    def has_add_permission(self, request):
        # Only allow one "About Us" entry
        if self.model.objects.exists():
            return False
        return True


@admin.register(TeamMember)
class TeamMemberAdmin(admin.ModelAdmin):
    list_display = ['name', 'position', 'order']
    list_editable = ['order']  # drag-reorder inline in the list view
    ordering = ['order']


@admin.register(PastEvent)
class PastEventAdmin(admin.ModelAdmin):
    list_display = ['title', 'date']
    ordering = ['-date']