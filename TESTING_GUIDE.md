# 🧪 Testing Guide - College Event & Club Management Portal

## Quick Start Testing

### 1. **Register a New Account**
- Navigate to `http://localhost:5173/register`
- Fill in the registration form:
  - **Name**: John Doe
  - **Email**: john@college.edu
  - **Password**: password123
  - **Confirm Password**: password123
- Click "Register"
- You'll be redirected to the login page

### 2. **Login**
- Navigate to `http://localhost:5173/login` (or click Login if not registered)
- Enter the credentials you just created:
  - **Email**: john@college.edu
  - **Password**: password123
- Click "Login"
- You should be redirected to the Dashboard

### 3. **Explore the Dashboard**
- View summary cards: Total Events, Active Clubs, Your Registrations, Upcoming Events
- Click quick action buttons to navigate:
  - 🎯 Browse Events
  - 👥 Explore Clubs
  - ➕ Create Event

### 4. **Browse Events**
- Click "Browse Events" or navigate to `/events`
- Features to test:
  - **Search Bar**: Type event names to search (e.g., "Tech")
  - **Filter by Club**: Select a club from the dropdown
  - **Click Event Card**: View event details
  - **Scroll**: See all 8 dummy events

### 5. **Register for Events**
- Click on any event card to open Event Details
- Click "✅ Register for Event" button
- See the progress bar update
- Check "You are registered for this event" message
- Button changes to "🚫 Unregister"

### 6. **Create Event**
- Navigate to `/create-event` or use sidebar menu
- Fill in the form:
  - **Event Title**: Annual Hackathon
  - **Club**: Tech Club
  - **Date**: Select any future date
  - **Time**: 2:00 PM
  - **Venue**: Main Auditorium
  - **Capacity**: 200
  - **Description**: A 24-hour coding competition
- Click "Create Event"
- Event is saved to localStorage
- You'll be redirected to events page

### 7. **Browse Clubs**
- Click "👥 Clubs" in the sidebar or dashboard
- Search for clubs (e.g., "Tech")
- Click on any club card to see club details

### 8. **View Club Details**
- See club information:
  - Members count
  - Founded year
  - Number of events
  - Club description
  - Contact email
- Scroll down to see all events by that club

### 9. **View Profile**
- Click "👤 Profile" in the sidebar
- View your registered events
- See all events you registered for in one place
- Unregister from events by clicking them

### 10. **Test Navigation**
- Use the Sidebar menu to navigate between sections
- Click "Back" buttons on detail pages
- Use the top Navbar buttons

---

## 🔍 Testing localStorage Features

### Check localStorage in Browser DevTools:

1. **Open DevTools**: Press `F12` or `Ctrl+Shift+I`
2. **Go to Application tab** → Storage → Cookies → Local Storage
3. **Select your localhost URL**

You should see these keys after using the app:
- `users` - Array of registered users
- `currentUser` - Currently logged-in user
- `registeredEvents` - Events you registered for
- `createdEvents` - Events you created

---

## 🧪 Test Scenarios

### Scenario 1: New User Journey
1. Register new account
2. Login
3. View dashboard
4. Browse events
5. Register for 2-3 events
6. View profile to see registered events

### Scenario 2: Event Creation
1. Login
2. Go to Create Event
3. Fill form and submit
4. Event appears in Events list
5. Can view its details

### Scenario 3: Club Exploration
1. Login
2. Browse clubs
3. Search for "Tech"
4. Click Tech Club
5. See only Tech Club events

### Scenario 4: Event Filtering
1. Go to Events
2. Search for "Culture"
3. Filter by "Cultural Club"
4. See only Cultural Club events

---

## ✅ Features Checklist

- [ ] Registration works and saves to localStorage
- [ ] Login validates credentials correctly
- [ ] Dashboard shows correct counts
- [ ] Can search and filter events
- [ ] Event registration/unregistration works
- [ ] Can create new events
- [ ] Can view club details
- [ ] Can view profile and registered events
- [ ] Navigation between pages works smoothly
- [ ] Responsive design works on mobile/tablet
- [ ] localStorage persists data after refresh

---

## 🐛 Troubleshooting

### If app won't load:
```bash
# Make sure dev server is running
npm run dev

# If errors, try clearing node_modules and reinstalling
rm -r node_modules
npm install
npm run dev
```

### If localStorage data not persisting:
- Clear browser cache and cookies
- Check if localStorage is enabled in browser
- Refresh the page

### If routing not working:
- Make sure React Router DOM is installed: `npm install react-router-dom`
- Check console for errors (F12 → Console)

---

## 📊 Sample Test Data

### Available Clubs:
1. Tech Club (3 events)
2. Cultural Club (2 events)
3. Photography Club (1 event)
4. Entrepreneurship Club (1 event)
5. Sports Club (1 event)
6. Debate Club (1 event)
7. Film Club (1 event)

### Available Events:
- Annual Tech Summit
- Cultural Fest 2025
- Coding Marathon
- Photography Exhibition
- Business Workshop
- Sports Tournament
- Debate Competition
- Movie Night

---

**Happy Testing! 🎉**
