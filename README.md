# Job Feed Application

A full-stack web application for managing and displaying job listings. Built with Django REST Framework for the backend and React for the frontend.

## 🚀 Features

- **Job Management**: Add, edit, and delete job listings
- **Job Listings**: View all available jobs in a beautiful card layout
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Clean, professional interface with animations
- **REST API**: Well-structured API endpoints for job operations

## 🛠️ Tech Stack

### Backend

- **Django 5.2.7**: Web framework
- **Django REST Framework**: API development
- **SQLite**: Database (development)
- **CORS Headers**: Cross-origin resource sharing

### Frontend

- **React 18**: UI library
- **Vite**: Build tool and dev server
- **Axios**: HTTP client
- **React Router**: Client-side routing
- **CSS3**: Styling with modern features

## 📁 Project Structure

```
d:/React Practice/
├── backend/
│   ├── myEnv/                 # Python virtual environment
│   └── myProject/             # Django project
│       ├── myProject/         # Project settings
│       │   ├── settings.py
│       │   ├── urls.py
│       │   └── wsgi.py
│       └── myApp/             # Main Django app
│           ├── models.py      # Job model
│           ├── views.py       # API views
│           ├── serializers.py # Data serialization
│           ├── urls.py        # App URLs
│           └── admin.py       # Admin interface
├── my-app/                    # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx     # Navigation component
│   │   │   ├── Jobs.jsx       # Job form component
│   │   │   ├── JobList.jsx    # Job listings component
│   │   │   ├── Home.jsx       # Home page
│   │   │   ├── About.jsx      # About page
│   │   │   ├── Contact.jsx    # Contact page
│   │   │   └── *.css          # Component styles
│   │   ├── App.jsx            # Main app component
│   │   ├── main.jsx           # App entry point
│   │   └── App.css            # Global styles
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
└── README.md
```

## 🔧 Installation & Setup

### Prerequisites

- Python 3.8+
- Node.js 16+
- Git

### Backend Setup

1. **Navigate to backend directory:**

   ```bash
   cd backend/myProject
   ```

2. **Activate virtual environment:**

   ```bash
   # Windows
   myEnv\Scripts\activate
   # macOS/Linux
   source myEnv/bin/activate
   ```

3. **Install Python dependencies:**

   ```bash
   pip install django djangorestframework django-cors-headers
   ```

4. **Run migrations:**

   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

5. **Start Django server:**
   ```bash
   python manage.py runserver
   ```
   Server will run at: http://127.0.0.1:8000

### Frontend Setup

1. **Navigate to frontend directory:**

   ```bash
   cd my-app
   ```

2. **Install Node dependencies:**

   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```
   Frontend will run at: http://localhost:5174

## 📡 API Endpoints

| Method | Endpoint          | Description         |
| ------ | ----------------- | ------------------- |
| GET    | `/api/jobs/`      | List all jobs       |
| POST   | `/api/jobs/`      | Create new job      |
| GET    | `/api/jobs/{id}/` | Get specific job    |
| PUT    | `/api/jobs/{id}/` | Update specific job |
| DELETE | `/api/jobs/{id}/` | Delete specific job |

### API Response Format

**Job Object:**

```json
{
  "id": 1,
  "title": "Software Engineer",
  "company": "Tech Corp",
  "location": "New York, NY",
  "description": "Job description here...",
  "posted_at": "2024-01-15T10:30:00Z"
}
```

## 🎨 Frontend Pages

### Navigation

- **Home** (`/`): Landing page
- **About** (`/about`): About the application
- **Contact** (`/contact`): Contact information
- **Add Job** (`/job`): Form to add/edit jobs
- **Job List** (`/jobs`): Display all available jobs

### Components

#### Jobs.jsx (`/job`)

- Form for adding new jobs or editing existing ones
- Fields: Title, Company, Location, Description
- Submit/Update and Cancel buttons
- Form validation

#### JobList.jsx (`/jobs`)

- Grid layout of job cards
- Each card shows: Title, Company, Location, Description, Posted date
- "Apply Now" button on each card
- Responsive design

## 🔒 CORS Configuration

The backend is configured to allow requests from the frontend:

```python
# settings.py
CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",
]
```

## 📱 Responsive Design

The application is fully responsive:

- **Desktop**: Full layout with side-by-side elements
- **Tablet**: Adjusted grid and spacing
- **Mobile**: Single-column layout, touch-friendly buttons

## 🎯 Usage

1. **Adding Jobs:**

   - Navigate to "Add Job" page
   - Fill in the form fields
   - Click "Post Job"

2. **Viewing Jobs:**

   - Navigate to "Job List" page
   - Browse available job cards
   - Click "Apply Now" on desired jobs

3. **Managing Jobs:**
   - Use the form to edit existing jobs
   - Delete jobs if needed

## 🚀 Deployment

### Backend Deployment

1. Set `DEBUG = False` in settings.py
2. Configure production database (PostgreSQL recommended)
3. Set up static files serving
4. Use a WSGI server (Gunicorn)

### Frontend Deployment

1. Build the production bundle:
   ```bash
   npm run build
   ```
2. Serve the `dist` folder with any static server
3. Update API URLs to production backend

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Troubleshooting

### Common Issues

**Backend not starting:**

- Ensure virtual environment is activated
- Check if port 8000 is available
- Verify all dependencies are installed

**Frontend not loading:**

- Ensure backend is running
- Check if port 5174 is available
- Clear browser cache

**CORS errors:**

- Verify CORS settings in Django settings.py
- Check if frontend URL is in ALLOWED_ORIGINS

**API connection issues:**

- Confirm backend URL in frontend components
- Check network connectivity
- Verify Django server is running

## 📞 Support

For questions or issues:

- Check the troubleshooting section
- Review the API documentation
- Open an issue on GitHub

---

**Happy coding! 🎉**
