
## Installation Guide

### Django Backend Installation

#### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)

#### Important - When Cloning from GitHub
**Delete the existing environment folder and create a fresh one:**
```bash
# Navigate to backend directory
cd backend

# Delete the old environment (if it exists)
# Windows:
rmdir /s myenv

# macOS/Linux:
rm -rf myenv
```
This is necessary because virtual environments contain system-specific files and should not be shared across different systems.

#### Steps

**1. Create and Activate Virtual Environment**
```bash
# Create virtual environment
python -m venv myenv

# Activate virtual environment
# Windows:
myenv\Scripts\activate

# macOS/Linux:
source myenv/bin/activate
```

**2. Install Django and Required Packages**
```bash
pip install Django==5.2.11
pip install djangorestframework==3.16.1
pip install django-cors-headers==4.9.0
pip install django-filter==25.2
pip install requests==2.32.5
pip install python-decouple==3.8
pip install asgiref==3.11.1
pip install sqlparse==0.5.5
pip install tzdata==2025.3
```

**3. Installed Packages**
| Package | Version | Purpose |
|---------|---------|---------|
| Django | 5.2.11 | Web framework |
| djangorestframework | 3.16.1 | REST API toolkit |
| django-cors-headers | 4.9.0 | CORS handling |
| django-filter | 25.2 | Filtering support |
| requests | 2.32.5 | HTTP requests |
| python-decouple | 3.8 | Environment variables |
| asgiref | 3.11.1 | ASGI support |
| sqlparse | 0.5.5 | SQL parsing |
| tzdata | 2025.3 | Timezone data |

**4. Navigate to Backend Directory and Run Migrations**
```bash
cd backend/Free_weather
python manage.py migrate
```

**5. Start Django Development Server**
```bash
python manage.py runserver
```

### React.jsx Frontend Installation

#### Prerequisites
- Node.js 16.0 or higher
- npm (comes with Node.js)

#### Steps

**1. Navigate to Frontend Directory**
```bash
cd frontend/Weather_app
```

**2. Install React and Required Packages**
```bash
npm install react@19.2.0
npm install react-dom@19.2.0
npm install vite@7.3.1
npm install axios@latest
npm install bootstrap@5.x.x
npm install bootstrap-icons@1.13.1
```

**3. Installed Packages**
| Package | Version | Purpose |
|---------|---------|---------|
| react | 19.2.0 | UI library |
| react-dom | 19.2.0 | React DOM rendering |
| vite | 7.3.1 | Build tool & dev server |
| axios | latest | HTTP client |
| bootstrap | 5.x.x | CSS framework |
| bootstrap-icons | 1.13.1 | Icon library |

**4. Start React Development Server**
```bash
npm run dev
```

**5. Build for Production**
```bash
npm run build
```

---