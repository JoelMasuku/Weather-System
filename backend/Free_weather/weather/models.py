from django.db import models



class Location (models.Model):
    name=models.CharField(max_length=30)
    country=models.CharField(max_length=30)
    latitude = models.FloatField() 
    longitude = models.FloatField() 

    def __str__(self): 
        return f"{self.name}, {self.country}"

class WeatherSnapshot(models.Model):
    location = models.ForeignKey(Location, on_delete=models.CASCADE, related_name="snapshots")
    timestamp = models.DateTimeField(auto_now_add=True)
    temperature = models.FloatField()
    pressure = models.IntegerField()
    humidity = models.IntegerField()
    clouds = models.IntegerField()

    def __str__(self):
        return f"{self.location} - {self.temperature}° at {self.timestamp}"



class UserPreference(models.Model): 
    UNIT_CHOICES = [ ("metric", "Celsius"), 
                    ("imperial", "Fahrenheit"), ] 
    
    refresh_interval = models.IntegerField(default=60) # minutes 
    unit = models.CharField(max_length=10, choices=UNIT_CHOICES, default="metric") 


    def __str__(self): 
        return f"Preferences: {self.unit}, refresh every {self.refresh_interval} mins"
# Create your models here.
