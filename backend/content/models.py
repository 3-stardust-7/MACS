from django.db import models


class AboutUs(models.Model):
    """Stores the 'Who Are We' description. Only one row needed."""
    description = models.TextField()
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "About Us"
        verbose_name_plural = "About Us"

    def __str__(self):
        return "Who Are We description"


class TeamMember(models.Model):
    name = models.CharField(max_length=100)
    position = models.CharField(max_length=100)
    photo = models.ImageField(upload_to='team/', blank=True, null=True)
    order = models.PositiveIntegerField(default=0, help_text="Controls display order")

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f"{self.name} — {self.position}"


class PastEvent(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    date = models.DateField()
    image = models.ImageField(upload_to='events/', blank=True, null=True)

    class Meta:
        ordering = ['-date']  # newest first

    def __str__(self):
        return f"{self.title} ({self.date})"