Coach Pace Rabbit

--- Thurs, Aug 8

Project setup

- Created a clean Python virtual environment (.venv) and activated it.
- Installed Django and Django REST Framework (`pip install django djangorestframework`).
- Started a new Django project named `coach_backend`.
- Verified the server runs successfully at http://127.0.0.1:8000/.

App creation

- Created a `training` app for workout-related features.
- Added `training` and `rest_framework` to INSTALLED_APPS in `settings.py`.
- Configured MEDIA_URL and MEDIA_ROOT to handle uploaded files.

Upload-only API endpoint

- Implemented a `FitUploadView` API view that:
  - Accepts .fit files via POST request (form-data key `file`).
  - Saves them into `media/uploads/fit/YYYY/MM/DD/`.
  - Returns the file URL in the response.
- Configured `urls.py` in both `training` and `coach_backend` to serve this endpoint.
- Tested successfully with Postman, confirming a `201 Created` status.

.FIT file parsing

- Installed `fitparse` and `python-dateutil` for file analysis.
- Added a `parse_fit()` helper function to extract:
  - Workout date
  - Distance (miles)
  - Duration (minutes)
  - Average heart rate
  - Average pace (min/mi)
- Updated the upload endpoint to return parsed metrics along with the file URL.
- Verified Postman responses include accurate workout data.

Unit preference

- Modified parsing logic to report values in miles and min/mi for pace instead of kilometers.

--- Fri, Aug 9

Frontend & Strava Integration Prep

- Initialized React frontend with Vite.
- Installed React Router for page navigation.
- Created basic `App.jsx`, `Login.jsx`, and routing structure.
- Prepared Django backend for Strava OAuth flow (`/strava/login/` and `/strava/callback/` endpoints).
- Confirmed OAuth redirect to Strava works successfully.

--- Sat, Sept 21

Strava OAuth & Token Storage

- Fixed `utc` timezone bug in `strava_callback` by importing `from django.utils.timezone import utc`.
- Updated callback to save access/refresh tokens and expiration.
- Implemented `update_or_create` logic to persist workouts from Strava into database.
- Fixed unique constraint error by properly matching on `strava_id`.
- Frontend now extracts `access`/`refresh` tokens from query params and saves them in localStorage.
- Verified full login flow with Strava works.

--- Sun, Sept 22

Workout API & Display

- Created `/api/workouts/` and `/api/workouts/<id>/insights/` endpoints.
- Verified 401 handling on expired/invalid JWTs; frontend forces re-login.
- Implemented `Workouts.jsx` page to fetch workouts and list them.
- Styled workout list in card-style feed, consistent with login page design.
- Updated list to display “Run” for distance > 0 and “Gym” for 0 miles.

--- Mon, Sept 23

Workout Detail & Insights

- Implemented `WorkoutDetail.jsx` to fetch details + AI insights from `/api/workouts/:id/insights/`.
- Fixed duplicate render bug by correcting state handling in useEffect.
- Rounded values for cleaner display:
  - Distance: 2 decimals
  - Duration: rounded to nearest minute
  - Pace: 2 decimals
- Styled detail page with card layout, consistent typography, and spacing.

--- Tues, Sept 24

Global Styling & Navbar

- Consolidated styles into `/src/styles/` directory (`Login.css`, `Workouts.css`, `WorkoutDetail.css`, `Navbar.css`).
- Added `Navbar.jsx` component with `Workouts`, `Login`, and `Logout` links.
- Hid navbar on login page for a cleaner layout.
- Implemented logout functionality:
  - Clears tokens
  - Redirects user to `/login`.
- Unified app styling to match a “social media” feed aesthetic.

