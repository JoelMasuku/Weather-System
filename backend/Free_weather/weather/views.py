from rest_framework import viewsets, status
from rest_framework.response import Response
from .models import Location, WeatherSnapshot, UserPreference
from .Serializers import LocationSerializer, WeatherSnapshotSerializer, UserPreferenceSerializer, LocationDisplaySerializer
from .weatherAPI import save_weather_snapshot, fetch_day_summary, fetch_weather_data
from rest_framework.decorators import action

class LocationViewSet(viewsets.ModelViewSet):
    queryset = Location.objects.all()
    serializer_class = LocationSerializer

    @action(detail=False, methods=["post"])
    def fetch_snapshot_by_coords(self, request):
        """
        POST endpoint that accepts `latitude` and `longitude` and
        creates a WeatherSnapshot for the matching Location.
        Returns 201 with the snapshot data on success, or 404 if no Location matches.
        """
        try:
            lat = request.data.get('latitude')
            lon = request.data.get('longitude')
            if lat is None or lon is None:
                return Response({"error": "Both 'latitude' and 'longitude' are required."}, status=status.HTTP_400_BAD_REQUEST)

            try:
                latitude = float(lat)
                longitude = float(lon)
            except (TypeError, ValueError):
                return Response({"error": "Invalid latitude or longitude."}, status=status.HTTP_400_BAD_REQUEST)

          
            qs = Location.objects.filter(latitude=latitude, longitude=longitude)
            location = qs.first()
            if not location:
                delta = 0.0001
                qs = Location.objects.filter(latitude__gte=latitude - delta, latitude__lte=latitude + delta,
                                             longitude__gte=longitude - delta, longitude__lte=longitude + delta)
                location = qs.first()

            if not location:
                return Response({"error": "Location not found for provided coordinates."}, status=status.HTTP_404_NOT_FOUND)

            snapshot = save_weather_snapshot(location)
            serializer = WeatherSnapshotSerializer(snapshot)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=False, methods=["post"])
    def day_summary(self, request):
        """
        POST endpoint that accepts `latitude`, `longitude`, and `date` (YYYY-MM-DD)
        and returns the OpenWeather day_summary JSON for those coordinates.
        """
        try:
            lat = request.data.get('latitude')
            lon = request.data.get('longitude')
            date = request.data.get('date')
            if lat is None or lon is None or date is None:
                return Response({"error": "'latitude', 'longitude' and 'date' are required."}, status=status.HTTP_400_BAD_REQUEST)

            try:
                latitude = float(lat)
                longitude = float(lon)
            except (TypeError, ValueError):
                return Response({"error": "Invalid latitude or longitude."}, status=status.HTTP_400_BAD_REQUEST)

            data = fetch_day_summary(latitude, longitude, date)
            return Response(data, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=False, methods=["get"])
    def onecall(self, request):
        """
        GET endpoint that accepts `latitude` and `longitude` as query parameters
        and returns the full OpenWeather onecall timemachine API response.
        """
        try:
            lat = request.query_params.get('latitude')
            lon = request.query_params.get('longitude')
            if lat is None or lon is None:
                return Response({"error": "Both 'latitude' and 'longitude' are required."}, status=status.HTTP_400_BAD_REQUEST)

            try:
                latitude = float(lat)
                longitude = float(lon)
            except (TypeError, ValueError):
                return Response({"error": "Invalid latitude or longitude."}, status=status.HTTP_400_BAD_REQUEST)

            data = fetch_weather_data(latitude, longitude)
            return Response(data, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

class WeatherSnapshotViewSet(viewsets.ModelViewSet):
    queryset = WeatherSnapshot.objects.all()
    serializer_class = WeatherSnapshotSerializer

class UserPreferenceViewSet(viewsets.ModelViewSet):
    queryset = UserPreference.objects.all()
    serializer_class = UserPreferenceSerializer

class LocationDisplayViewSet(viewsets.ModelViewSet):
    queryset = Location.objects.all()
    serializer_class = LocationDisplaySerializer


class WeatherSnapshotViewSet(viewsets.ModelViewSet):
    queryset = WeatherSnapshot.objects.all()
    serializer_class = WeatherSnapshotSerializer

    @action(detail=True, methods=["post"])
    def fetch(self, request, pk=None):
        """
        Custom endpoint: fetch weather data for a given Location
        and save a new WeatherSnapshot.
        """
        try:
            location = Location.objects.get(pk=pk)
            snapshot = save_weather_snapshot(location)
            serializer = WeatherSnapshotSerializer(snapshot)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        except Location.DoesNotExist:
            return Response({"error": "Location not found"}, status=status.HTTP_404_NOT_FOUND)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
