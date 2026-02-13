from django.contrib import admin
from .models import Location, WeatherSnapshot, UserPreference

admin.site.register(Location)
admin.site.register(WeatherSnapshot)
admin.site.register(UserPreference)

# Register your models here.
