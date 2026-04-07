# Event Booking App

Web application for booking events from pre-defined calendar slots.

## Tech Stack

- **Backend**: Python / Django + Django REST Framework
- **Frontend**: Angular 15 + Angular Material
- **Database**: SQLite (dev)
- **Auth**: JWT (djangorestframework-simplejwt)

## Project Structure

```
event-booking/
├── backend/              # Django project
│   ├── accounts/         # User auth + preferences
│   ├── events/           # Time slots + bookings
│   ├── core/             # Settings, URLs
│   ├── requirements.txt
│   └── seed.py           # Demo data
└── event-booking-ui/     # Angular 15 frontend
    └── src/app/
        ├── components/   # login, preferences, calendar, admin
        ├── services/     # auth, events
        ├── guards/       # auth guard
        └── models/       # TypeScript interfaces
```

## Prerequisites

- Python 3.8+
- Node.js 18+ (use nvm if needed)
- Angular CLI 15

## Setup & Run

### Backend

```bash
cd backend

# create and activate virtual environment
python3 -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

# install dependencies
pip install -r requirements.txt

# run migrations
python manage.py migrate

# (optional) load demo data
python seed.py

# start server — runs on http://localhost:8000
python manage.py runserver
```

### Frontend

```bash
cd event-booking-ui

# if using nvm
nvm use 18

npm install

# start dev server — runs on http://localhost:4200
npm start
```

Open http://localhost:4200 in your browser.

## Demo Accounts (after running seed.py)

| Username | Password  | Role  | Preferences      |
|----------|-----------|-------|-----------------|
| admin    | admin123  | Admin | —               |
| alice    | alice123  | User  | Cat 1, Cat 2    |
| bob      | bob123    | User  | Cat 2, Cat 3    |

## Features

### User
- Register / Login
- Set preferred event categories (Cat 1, Cat 2, Cat 3)
- Weekly calendar view — only shows slots from preferred categories
- Navigate weeks (prev/next)
- Filter by category
- Sign up for available slots
- Unsubscribe from booked slots
- Booked slots by others remain visible but cannot be double-booked

### Admin
- All user features
- Add new time slots (title, category, date/time)
- View all slots in a table with booking status

## API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| POST | /api/auth/register/ | Register new user |
| POST | /api/auth/login/ | Login (returns JWT) |
| GET | /api/auth/me/ | Current user info |
| PUT | /api/auth/me/preferences/ | Update preferences |
| GET | /api/slots/ | List slots (filtered by week/category) |
| POST | /api/slots/create/ | Create slot (admin only) |
| POST | /api/slots/:id/book/ | Book a slot |
| DELETE | /api/slots/:id/unbook/ | Unbook a slot |
| GET | /api/admin/slots/ | All slots with booking info (admin only) |
