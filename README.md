# 📚 College Event & Club Management Portal

A modern, responsive frontend application for managing college events and clubs built with **React**, **Vite**, and **Tailwind CSS**.

## ✨ Features

### Authentication
- **Registration Page**: Create new account with name, email, and password
- **Login Page**: Authenticate users with localStorage-based validation
- Simple & secure authentication using localStorage

### Dashboard
- Welcome message with user name
- Summary cards showing total events, clubs, upcoming events, and registrations
- Quick action buttons for easy navigation
- Recent upcoming events list

### Events Management
- **Browse Events**: View all college events in a grid layout
- **Search & Filter**: Search by title/description and filter by club
- **Event Details**: Full event information with registration status
- **Event Registration**: Register/unregister for events with capacity tracking
- **Create Event**: Add new events to the portal (stored in localStorage)

### Clubs
- **Browse Clubs**: View all active college clubs
- **Club Details**: Detailed club information with member count and events
- **Club Events**: View all events organized by each club

### User Profile
- View user information
- See all registered events
- Track event attendance

## 🏗️ Project Structure

```
src/
├── pages/
│   ├── Login.jsx              # Login page with localStorage validation
│   ├── Register.jsx           # Registration page for new users
│   ├── Dashboard.jsx          # Main dashboard with summary cards
│   ├── Events.jsx             # Events listing with search & filter
│   ├── EventDetails.jsx       # Detailed event view and registration
│   ├── CreateEvent.jsx        # Create new event form
│   ├── Clubs.jsx              # Browse all clubs
│   ├── ClubDetails.jsx        # Club details and club-specific events
│   └── Profile.jsx            # User profile and registered events
├── components/
│   ├── Navbar.jsx             # Top navigation bar
│   ├── Sidebar.jsx            # Side navigation menu
│   ├── EventCard.jsx          # Event card component
│   └── ClubCard.jsx           # Club card component
├── data/
│   ├── events.js              # Dummy events data
│   └── clubs.js               # Dummy clubs data
├── App.jsx                    # Main app component
├── main.jsx                   # React entry point
├── router.jsx                 # React Router configuration
├── App.css                    # App styles
└── index.css                  # Global styles with Tailwind
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or navigate to the project**
   ```bash
   cd Event-managment
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173`

### Build for Production
```bash
npm run build
```

## 🔐 Authentication

The app uses **localStorage-based authentication**:

- **Registration**: User data is stored in `localStorage` with key `users` as a JSON array
- **Login**: Credentials are validated against stored user data
- **Session**: Currently logged-in user is stored in `localStorage` with key `currentUser`

### Sample Users (After Registration)
You can create test accounts through the registration page.

## 📊 Data Storage

All data is stored in the browser's localStorage:

| Key | Description | Format |
|-----|-------------|--------|
| `users` | Array of registered users | `[{name, email, password}, ...]` |
| `currentUser` | Currently logged-in user | `{name, email, password}` |
| `registeredEvents` | Event IDs user is registered for | `[1, 2, 3, ...]` |
| `createdEvents` | User-created events | `[{id, title, club, ...}, ...]` |

## 🎨 Styling

Built with **Tailwind CSS** for:
- Responsive design
- Clean, modern UI
- Utility-first approach
- Custom components and utilities defined in `index.css`

### Key Styles
- **Colors**: Blue and purple gradients for headers
- **Cards**: Rounded with shadows for depth
- **Responsive**: Mobile-first design with `md:` and `lg:` breakpoints
- **Interactions**: Smooth transitions and hover effects

## 🛣️ Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Dashboard | Home page (requires login) |
| `/register` | Register | User registration |
| `/login` | Login | User login |
| `/dashboard` | Dashboard | Main dashboard |
| `/events` | Events | Browse all events |
| `/event/:id` | EventDetails | Event details page |
| `/create-event` | CreateEvent | Create new event |
| `/clubs` | Clubs | Browse all clubs |
| `/club/:id` | ClubDetails | Club details |
| `/profile` | Profile | User profile |

## 📝 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## 🔧 Technologies Used

- **React 19.2**: UI framework
- **Vite 7.2**: Build tool and dev server
- **React Router DOM 6**: Client-side routing
- **Tailwind CSS 4**: Utility-first CSS framework
- **JavaScript (ES6+)**: Programming language

## 📱 Responsive Design

The application is fully responsive:
- **Mobile**: Single column layout
- **Tablet**: 2-column grid for cards
- **Desktop**: 3-4 column grid for optimal viewing

## 🎯 Features Highlights

✅ localStorage-based authentication (no backend required)
✅ 9 fully functional pages
✅ Event search and filtering
✅ Event registration management
✅ Create new events
✅ Club browsing and details
✅ User profile with registered events
✅ Responsive design
✅ Clean, modern UI
✅ Smooth navigation with React Router

## 🚀 Future Enhancements

- Backend API integration (if needed)
- Email notifications for event reminders
- Social sharing features
- User roles (Admin, Moderator, Student)
- Event comments and ratings
- Calendar view for events
- QR code generation for event check-in
- Dark mode support

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built as a complete College Event & Club Management Portal frontend solution.

---

**Happy Coding! 🎉**
