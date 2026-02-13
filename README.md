# Free Weather App

A full-stack weather tracking application that allows users to manage multiple locations and retrieve real-time weather data from the OpenWeatherMap API.

## 🌟 Features

- ✅ Add and manage multiple weather locations
- ✅ Display paginated location list
- ✅ Fetch real-time weather data using OpenWeatherMap 2.5 API
- ✅ View comprehensive weather information (temperature, humidity, pressure, wind, etc.)
- ✅ Responsive UI with Bootstrap styling
- ✅ CORS-enabled REST API
- ✅ Professional weather dashboard

## 🏗️ Architecture

```
Free Weather App
├── Backend (Django REST API)
│   ├── Location Management
│   ├── Weather Data Integration
│   └── SQLite Database
│
└── Frontend (React + Vite)
    ├── Landing Page
    ├── Location Management UI
    ├── Weather Dashboard
    └── Responsive Design
```

## 📋 Tech Stack

### Backend
- **Framework**: Django 5.2.11
- **API**: Django REST Framework 3.16.1
- **Database**: SQLite3
- **CORS**: django-cors-headers
- **Python Version**: 3.x

### Frontend
- **Framework**: React 19.2.0
- **Build Tool**: Vite 7.3.1
- **HTTP Client**: Axios
- **UI Framework**: Bootstrap 5
- **Icons**: Bootstrap Icons 1.13.1

### External Services
- **Weather Data**: OpenWeatherMap API 2.5

## 🚀 Quick Start

### Backend Setup

#### 1. Navigate to Backend Directory
```bash
cd backend/Free_weather
```

#### 2. Activate Virtual Environment
```bash
# Windows
..\myenv\Scripts\activate

# macOS/Linux
source ../myenv/bin/activate
```

#### 3. Set OpenWeatherMap API Key
```bash
# Windows PowerShell
$env:OPENWEATHER_API_KEY = "b6a7216d13a9ac60c2861f011aaaf9e1"

# Windows CMD
set OPENWEATHER_API_KEY=b6a7216d13a9ac60c2861f011aaaf9e1

# macOS/Linux
export OPENWEATHER_API_KEY=b6a7216d13a9ac60c2861f011aaaf9e1
```

#### 4. Apply Database Migrations (if needed)
```bash
python manage.py migrate
```

#### 5. Run Development Server
```bash
python manage.py runserver
```

Server runs on: **http://127.0.0.1:8000**

### Frontend Setup

#### 1. Navigate to Frontend Directory
```bash
cd frontend/Weather_app
```

#### 2. Install Dependencies
```bash
npm install
```

#### 3. Run Development Server
```bash
npm run dev
```

Server runs on: **http://localhost:5173** or **http://localhost:3000**

#### 4. Build for Production
```bash
npm run build
```

## 📁 Project Structure

### Backend Structure
```
backend/
├── Free_weather/              # Django project settings
│   ├── settings.py           # Configuration
│   ├── urls.py              # Main routes
│   ├── asgi.py              # ASGI config
│   └── wsgi.py              # WSGI config
├── weather/                  # Weather app
│   ├── models.py            # Database models
│   ├── views.py             # API ViewSets
│   ├── Serializers.py       # DRF Serializers
│   ├── Urls.py              # App routes
│   ├── weatherAPI.py        # OpenWeather integration
│   ├── admin.py             # Django admin
│   ├── apps.py              # App config
│   └── migrations/          # Database migrations
├── db.sqlite3               # SQLite database
└── manage.py                # Django CLI
```

### Frontend Structure
```
frontend/Weather_app/src/
├── App.jsx                  # Main app component
├── main.jsx                 # React entry point
├── App.css                  # App styles
├── index.css                # Global styles
├── location.css             # Shared styles
├── location.jsx             # Add location form
├── locationList.jsx         # Paginated locations
├── locationList.css         # List styles
├── landingPage.jsx          # Landing page
├── WeatherReport.jsx        # Weather report button
├── WeatherSnapShot.jsx      # Weather fetcher
├── WeatherDashBoard.jsx     # Weather display
├── DaySummary.jsx          # Day summary (optional)
└── assets/                  # Static assets
```

## 🔌 API Endpoints

### Base URL
```
http://127.0.0.1:8000/api/
```

### Location Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/location/` | List all locations |
| POST | `/location/` | Create new location |
| GET | `/location/{id}/` | Get specific location |
| PUT | `/location/{id}/` | Update location |
| DELETE | `/location/{id}/` | Delete location |

### Display Location Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/Display-location/` | List locations (for UI display) |

### Weather Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/weather/` | List all weather snapshots |
| POST | `/weather/` | Create snapshot |

### Example Requests

**Add a Location:**
```bash
POST http://127.0.0.1:8000/api/location/
Content-Type: application/json

{
  "name": "New York",
  "country": "United States",
  "latitude": 40.7128,
  "longitude": -74.0060
}
```

**Get Weather Data:**
```bash
GET http://127.0.0.1:8000/api/Display-location/
```

## 🗄️ Database Models

### Location
```python
- name: CharField (max 30)
- country: CharField (max 30)
- latitude: FloatField
- longitude: FloatField
```

### WeatherSnapshot
```python
- location: ForeignKey(Location)
- timestamp: DateTimeField (auto)
- temperature: FloatField
- pressure: IntegerField
- humidity: IntegerField
- clouds: IntegerField
```

### UserPreference
```python
- refresh_interval: IntegerField (default: 60 minutes)
- unit: CharField (metric/imperial, default: metric)
```

## 🎨 Frontend Components

### App.jsx
Root component that renders the landing page.

### LandingPage.jsx
Main landing page with:
- Hero section with title
- Add location button
- Weather report button
- Location list

### Location.jsx
Form component for adding new locations with:
- Name input
- Country input
- Latitude input
- Longitude input
- Success/error messages

### LocationList.jsx
Paginated list component with:
- 8 items per page
- Pagination controls
- Location cards with info
- Edit/delete actions (optional)

### WeatherReport.jsx
Button component that opens weather data modal.

### WeatherSnapShot.jsx
Weather fetching component that:
- Loads available locations
- Allows location selection
- Fetches weather from OpenWeatherMap API
- Displays data in WeatherDashBoard

### WeatherDashBoard.jsx
Weather display component showing:
- Temperature (°C)
- Pressure (hPa)
- Humidity (%)
- Weather condition
- Wind speed & direction
- Feels like temperature
- Location name
- Coordinates

## 🌐 OpenWeatherMap API Integration

**API Endpoint Used:**
```
https://api.openweathermap.org/data/2.5/weather
```

**API Key:**
```
b6a7216d13a9ac60c2861f011aaaf9e1
```

**Response Format:**
```json
{
  "coord": { "lon": -74.006, "lat": 40.7128 },
  "weather": [
    { "id": 800, "main": "Clear", "description": "clear sky", "icon": "01d" }
  ],
  "main": {
    "temp": 5.32,
    "feels_like": 2.15,
    "humidity": 81,
    "pressure": 1013
  },
  "wind": { "speed": 3.6, "deg": 200 },
  "sys": { "country": "US" },
  "name": "New York"
}
```

## ⚙️ Configuration

### Backend Configuration (settings.py)

**CORS Settings:**
```python
CORS_ALLOWED_ORIGINS = [
    'http://localhost:3000',
    'http://localhost:5173',
    'http://127.0.0.1:3000',
    'http://127.0.0.1:5173',
]
```

**Installed Apps:**
```python
INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'corsheaders',
    'rest_framework',
    'weather'
]
```

### Frontend Configuration

All API calls use hardcoded localhost URLs:
- Backend: `http://127.0.0.1:8000`
- OpenWeatherMap: `https://api.openweathermap.org/data/2.5/weather`

## 🔍 Data Flow

```
1. User opens Landing Page
   ↓
2. LocationList fetches all locations
   ↓
3. User clicks "Add Location"
   → Location form modal opens
   → User enters location details
   → Submits to backend
   → Location saved to database
   ↓
4. User clicks "Weather Report"
   → Weather modal opens
   → User selects location
   → Clicks "Get Weather Data"
   ↓
5. WeatherSnapShot fetches weather from OpenWeatherMap API
   ↓
6. WeatherDashBoard displays formatted weather data
```

## 🐛 Troubleshooting

### CORS Errors
- Ensure frontend URL is in `CORS_ALLOWED_ORIGINS`
- Check browser console for specific errors

### API Key Issues
- Verify OpenWeatherMap API key is set correctly
- Check environment variable: `OPENWEATHER_API_KEY`

### Location Not Showing
- Ensure backend is running on port 8000
- Check network tab in browser DevTools
- Verify database has locations

### Weather Data Not Displaying
- Verify selected location has valid coordinates
- Check OpenWeatherMap API response in browser console
- Ensure API key has valid quota

## 📦 Dependencies

### Backend
```
Django==5.2.11
djangorestframework==3.16.1
django-cors-headers==4.9.0
django-filter==25.2
requests==2.32.5
python-decouple==3.8
```

### Frontend
```
react==19.2.0
react-dom==19.2.0
bootstrap==5.x.x
bootstrap-icons==1.13.1
axios==latest
vite==7.3.1
```

## 🚢 Deployment

### Backend Deployment
```bash
# Update settings.py
DEBUG = False
ALLOWED_HOSTS = ['your-domain.com']

# Collect static files
python manage.py collectstatic

# Run with production server (Gunicorn)
gunicorn Free_weather.wsgi
```

### Frontend Deployment
```bash
# Build production bundle
npm run build

# Deploy dist/ folder to web server
# (Netlify, Vercel, GitHub Pages, etc.)
```

## 📝 License

MIT License - feel free to use this project for learning or commercial purposes.

## 👨‍💻 Development Notes

- Backend API runs on **port 8000**
- Frontend dev server runs on **port 5173**
- Both services use **CORS** for communication
- Database is **SQLite** (suitable for development)
- No authentication required (add in future)

## 🔄 Workflow

1. **Add Location**: Users add cities/locations via form
2. **Fetch Weather**: Select location and fetch current weather
3. **View Data**: Weather dashboard displays comprehensive info
4. **Manage**: Edit/delete locations as needed

## 🎯 Future Enhancements

- [ ] User authentication & accounts
- [ ] Weather forecasts (hourly, daily)
- [ ] Weather alerts & notifications
- [ ] Chart & graph visualizations
- [ ] Dark mode support
- [ ] Multiple languages
- [ ] Mobile app (React Native)
- [ ] WebSocket for real-time updates

## ❓ FAQ

**Q: Where do I get an OpenWeatherMap API key?**
A: Visit https://openweathermap.org/api and sign up for a free account.

**Q: Can I use this in production?**
A: Yes, but add authentication, use PostgreSQL instead of SQLite, and deploy with proper security settings.

**Q: How do I add more weather information?**
A: Modify WeatherDashBoard.jsx to display additional fields from the API response.

**Q: Can I change the timezone?**
A: Yes, modify the timezone setting in WeatherDashBoard.jsx component.

---

**Last Updated:** February 13, 2026
**Version:** 1.0.0
**Status:** Active Development
