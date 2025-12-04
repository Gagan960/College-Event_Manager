# 🚀 Quick Start Guide

## ⚡ Get Running in 30 Seconds

### 1. **Navigate to Project**
```bash
cd "Event-managment"
```

### 2. **Install Dependencies**
```bash
npm install
```

### 3. **Start Development Server**
```bash
npm run dev
```

### 4. **Open Browser**
- Go to `http://localhost:5173`
- You'll see the Register page

---

## 👤 Test Account Flow (2 Minutes)

### Register
1. Click "Register here" or go to `/register`
2. Fill in:
   - **Name**: TestUser
   - **Email**: test@college.edu
   - **Password**: test123
   - **Confirm**: test123
3. Click "Register" → Success message → Auto-redirects to login

### Login
1. Enter credentials:
   - **Email**: test@college.edu
   - **Password**: test123
2. Click "Login" → Redirects to Dashboard ✅

---

## 🎯 Explore Features (5 Minutes)

### Dashboard
- See summary cards
- Click "Browse Events"

### Events Page
- View 8 sample events
- Search: type "Tech"
- Filter: select "Tech Club"
- Click event card to see details

### Register for Event
- Click any event
- Click "✅ Register for Event"
- Progress bar updates
- Button changes to "🚫 Unregister"

### Create Event
- Click "Create Event" in sidebar
- Fill form and submit
- See new event in Events list

### Profile
- Click "Profile" in sidebar
- See all registered events

### Clubs
- Click "Clubs" in sidebar
- See 7 clubs in grid
- Click club to see club events

---

## 🔧 Available Commands

```bash
npm run dev      # Start development server (port 5173)
npm run build    # Build for production (creates dist/)
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

---

## 💾 localStorage Debugging

### Check Data in Browser
1. Open DevTools: `F12`
2. Go to **Application** tab
3. Click **Local Storage**
4. Select `localhost:5173`

### See Stored Data
- `users`: All registered users
- `currentUser`: Currently logged-in user
- `registeredEvents`: Events you registered for
- `createdEvents`: Events you created

### Clear All Data
```javascript
// In browser console
localStorage.clear();
```

---

## 📱 Test Responsive Design

1. Open DevTools: `F12`
2. Click device toggle (mobile icon)
3. Test on:
   - iPhone (375px)
   - iPad (768px)
   - Desktop (1024px+)

---

## ✅ Quick Checklist

- [ ] App starts without errors
- [ ] Can register new account
- [ ] Can login with registered credentials
- [ ] Dashboard shows correct numbers
- [ ] Can search/filter events
- [ ] Can register for events
- [ ] Can create new events
- [ ] Can view club details
- [ ] Can view profile with registered events
- [ ] Can logout and redirect to login

---

## 🆘 Troubleshooting

### App Won't Start
```bash
# Clear cache and reinstall
rm -r node_modules package-lock.json
npm install
npm run dev
```

### Styles Not Loading
- Hard refresh browser: `Ctrl+Shift+R`
- Check console (F12) for errors

### localStorage Not Working
- Check if it's enabled: DevTools → Application → Storage
- Try private/incognito mode
- Clear browser cache

### Lost Your Test Account
- Just register a new one
- Or check localStorage in DevTools under `users` key

---

## 📚 Full Documentation

- **README.md** - Complete documentation
- **COMPONENT_API.md** - Component reference
- **TESTING_GUIDE.md** - Detailed testing scenarios
- **PROJECT_COMPLETION.md** - Completion summary

---

## 🎉 You're All Set!

Start exploring the app now:
```bash
npm run dev
# Then open http://localhost:5173
```

**Happy Coding!** 🚀

---

### Need Help?
- Check browser console (F12) for error messages
- Review TESTING_GUIDE.md for step-by-step scenarios
- Check COMPONENT_API.md for component details
