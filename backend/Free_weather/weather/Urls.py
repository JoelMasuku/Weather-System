from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import LocationViewSet, WeatherSnapshotViewSet, UserPreferenceViewSet,LocationDisplayViewSet

router = DefaultRouter()
router.register(r'location', LocationViewSet)
router.register(r'weather', WeatherSnapshotViewSet)
router.register(r'preference', UserPreferenceViewSet)
router.register(r'Display-location', LocationDisplayViewSet , basename='Display-location')

# weather_api = WeatherAPIController.as_view({
#     'get': 'current_weather'
# })

# forecast_api = WeatherAPIController.as_view({
#     'get': 'forecast'
# })

urlpatterns = [
    path('', include(router.urls)),
    # path('api/weather/current/<str:city_name>/', weather_api, name="current-weather"),
    # path('api/weather/forecast/<str:city_name>/', forecast_api, name="forecast-weather"),
]
