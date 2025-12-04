# 📚 Component Documentation

## Components Overview

### **Navbar Component** (`components/Navbar.jsx`)

**Purpose**: Top navigation bar visible on all authenticated pages

**Props**: None

**Features**:
- Displays user's name when logged in
- Logout button
- Login/Register links when not authenticated
- Gradient background (blue to purple)

**State**:
- `user`: Currently logged-in user from localStorage
- `navigate`: React Router navigation

**Usage**:
```jsx
<Navbar />
```

---

### **Sidebar Component** (`components/Sidebar.jsx`)

**Purpose**: Side navigation menu for authenticated pages

**Props**: None

**Features**:
- Dashboard link
- Events link
- Clubs link
- Create Event link
- Profile link
- Hover effects on menu items

**Usage**:
```jsx
<div className="flex">
  <Sidebar />
  <div className="flex-1">Main Content</div>
</div>
```

---

### **EventCard Component** (`components/EventCard.jsx`)

**Props**:
```javascript
event: {
  id: number,
  title: string,
  club: string,
  date: string (YYYY-MM-DD),
  time: string (e.g., "10:00 AM"),
  venue: string,
  description: string,
  image: string (URL),
  capacity: number,
  registered: number
}
```

**Features**:
- Clickable card linking to event details
- Displays event image
- Shows title, club, date, time, venue
- Truncated description
- Registration progress
- Hover animation (scale up, shadow increase)

**Usage**:
```jsx
<EventCard event={eventObject} />
```

---

### **ClubCard Component** (`components/ClubCard.jsx`)

**Props**:
```javascript
club: {
  id: number,
  name: string,
  description: string,
  members: number,
  founded: number (year),
  image: string (URL),
  email: string,
  eventCount: number
}
```

**Features**:
- Clickable card linking to club details
- Displays club image
- Shows name, description, members, founding year, events
- Hover animation (scale up, shadow increase)

**Usage**:
```jsx
<ClubCard club={clubObject} />
```

---

## Page Components

### **Register.jsx** (`pages/Register.jsx`)

**Route**: `/register`

**Features**:
- Registration form (name, email, password, confirm password)
- Validates all fields are filled
- Checks password match
- Prevents duplicate emails
- Saves to localStorage under `users` key
- Redirects to login on success
- Shows success/error messages

**State**:
```javascript
formData: {
  name: string,
  email: string,
  password: string,
  confirmPassword: string
}
message: string
```

**localStorage Write**:
```javascript
// users array
[
  { name: "John", email: "john@college.edu", password: "pass123" },
  ...
]
```

---

### **Login.jsx** (`pages/Login.jsx`)

**Route**: `/login`

**Features**:
- Login form (email, password)
- Validates credentials against users array
- Sets currentUser in localStorage on success
- Redirects to dashboard
- Shows error messages for invalid credentials

**State**:
```javascript
formData: {
  email: string,
  password: string
}
message: string
```

**localStorage Write**:
```javascript
// currentUser
{ name: "John", email: "john@college.edu", password: "pass123" }
```

---

### **Dashboard.jsx** (`pages/Dashboard.jsx`)

**Route**: `/`, `/dashboard`

**Features**:
- Requires authentication (redirects to login if not)
- Shows 4 summary cards:
  - Total Events (8)
  - Active Clubs (7)
  - Your Registrations (count)
  - Upcoming Events (count)
- Quick action buttons to navigate
- Recent upcoming events list
- Uses Navbar + Sidebar layout

**Data Sources**:
- `dummyEvents` from data/events.js
- `dummyClubs` from data/clubs.js
- `registeredEvents` from localStorage

---

### **Events.jsx** (`pages/Events.jsx`)

**Route**: `/events`

**Features**:
- Grid layout of event cards
- Search bar for title/description search
- Filter dropdown by club
- Real-time filtering
- Shows "No events found" message when filtered empty
- Uses Navbar + Sidebar layout

**State**:
```javascript
searchTerm: string
filterClub: string
filteredEvents: array
```

**Data Sources**:
- `dummyEvents` from data/events.js
- `dummyClubs` for filter dropdown

---

### **EventDetails.jsx** (`pages/EventDetails.jsx`)

**Route**: `/event/:id`

**Features**:
- Detailed event view with large image
- Full event information:
  - Club name
  - Date (formatted)
  - Time
  - Venue
  - Description
- Registration status indicator
- Capacity progress bar with percentage
- Register/Unregister button
- Success/error messages
- Back button to events

**State**:
```javascript
event: object
isRegistered: boolean
message: string
```

**localStorage Operations**:
- Read: `registeredEvents` array
- Write: Adds/removes event ID from array

---

### **CreateEvent.jsx** (`pages/CreateEvent.jsx`)

**Route**: `/create-event`

**Features**:
- Form with fields:
  - Event title
  - Club selector
  - Date picker
  - Time input
  - Venue input
  - Capacity number
  - Description textarea
- Validates all fields required
- Saves to localStorage under `createdEvents`
- Auto-generates event ID
- Sets default image
- Redirects to events on success

**State**:
```javascript
formData: {
  title: string,
  club: string,
  date: string (YYYY-MM-DD),
  time: string,
  venue: string,
  description: string,
  capacity: number
}
message: string
```

**localStorage Write**:
```javascript
// createdEvents array (in addition to dummyEvents)
{
  id: number,
  title: string,
  club: string,
  date: string,
  time: string,
  venue: string,
  description: string,
  capacity: number,
  image: string,
  registered: 0
}
```

---

### **Clubs.jsx** (`pages/Clubs.jsx`)

**Route**: `/clubs`

**Features**:
- Grid layout of club cards
- Search bar for club name search
- Real-time filtering
- Uses Navbar + Sidebar layout

**State**:
```javascript
searchTerm: string
filteredClubs: array
```

**Data Sources**:
- `dummyClubs` from data/clubs.js

---

### **ClubDetails.jsx** (`pages/ClubDetails.jsx`)

**Route**: `/club/:id`

**Features**:
- Club header image
- Club information display:
  - Name (large heading)
  - Members count (large number)
  - Founded year
  - Events organized
  - Description
  - Contact email
- Shows all events organized by the club
- Back button to clubs
- Uses Navbar + Sidebar layout

**Data Sources**:
- `dummyClubs` for club info
- `dummyEvents` filtered by club name

---

### **Profile.jsx** (`pages/Profile.jsx`)

**Route**: `/profile`

**Features**:
- User information display:
  - Full name
  - Email address
  - Member since date
- List of all registered events as cards
- Registration count
- "Browse Events" button if no registrations
- Uses Navbar + Sidebar layout

**State**:
```javascript
user: object
registeredEvents: array
```

**Data Sources**:
- `currentUser` from localStorage
- `registeredEvents` array from localStorage
- Events filtered from `dummyEvents`

---

## Routing Configuration (`router.jsx`)

```javascript
Routes:
/                 → Dashboard
/register         → Register
/login            → Login
/dashboard        → Dashboard
/events           → Events
/event/:id        → EventDetails
/create-event     → CreateEvent
/clubs            → Clubs
/club/:id         → ClubDetails
/profile          → Profile
```

---

## Data Structure

### **Event Object**
```javascript
{
  id: number,
  title: string,
  club: string,
  date: string,        // "2025-12-15"
  time: string,        // "10:00 AM"
  venue: string,
  description: string,
  image: string,       // URL
  capacity: number,
  registered: number
}
```

### **Club Object**
```javascript
{
  id: number,
  name: string,
  description: string,
  members: number,
  founded: number,     // Year
  image: string,       // URL
  email: string,
  eventCount: number
}
```

### **User Object**
```javascript
{
  name: string,
  email: string,
  password: string
}
```

---

## localStorage Keys

| Key | Type | Description |
|-----|------|-------------|
| `users` | Array | All registered users |
| `currentUser` | Object | Currently logged-in user |
| `registeredEvents` | Array | Event IDs user registered for |
| `createdEvents` | Array | Events created by user |

---

## Styling Classes & Utilities

### Custom Tailwind Components (from index.css)
- `.btn-primary` - Blue primary button
- `.btn-secondary` - Gray secondary button
- `.card` - White card with shadow
- `.input-field` - Form input styling

### Common Color Patterns
- **Blue**: `bg-blue-600 hover:bg-blue-700`
- **Purple**: `bg-purple-600 hover:bg-purple-700`
- **Green**: `bg-green-600 hover:bg-green-700`
- **Red**: `bg-red-600 hover:bg-red-700`

### Layout Patterns
- **Grid**: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`
- **Flex**: `flex justify-between items-center`
- **Space**: `space-y-4` (vertical) or `gap-6` (grid)

---

## Development Tips

### Adding a New Page
1. Create component in `src/pages/YourPage.jsx`
2. Add route in `src/router.jsx`
3. Import required components
4. Use Navbar + Sidebar for authenticated pages
5. Add navigation link in Sidebar if needed

### Adding a New Component
1. Create component in `src/components/YourComponent.jsx`
2. Define props clearly
3. Use Tailwind classes for styling
4. Import and use in pages

### Managing State
- Use `useState` for component state
- Use `useEffect` for side effects (localStorage access)
- Use `useNavigate` from React Router for navigation
- Use `useParams` to get URL parameters

### localStorage Patterns
```javascript
// Read
const data = JSON.parse(localStorage.getItem('key') || '[]');

// Write
localStorage.setItem('key', JSON.stringify(data));

// Delete
localStorage.removeItem('key');
```

---

**For questions or issues, check the TESTING_GUIDE.md or README.md**
