import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { dummyEvents } from "../data/events";
import { dummyClubs } from "../data/clubs";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const [registeredEvents, setRegisteredEvents] = useState([]);

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
      navigate("/login");
    } else {
      setUser(JSON.parse(currentUser));
      const registered = JSON.parse(
        localStorage.getItem("registeredEvents") || "[]"
      );
      setRegisteredEvents(registered);
    }
  }, [navigate]);

  if (!user) return null;

  const upcomingEvents = dummyEvents.filter((e) => new Date(e.date) > new Date());

  return (
    <div>
      <Navbar />
      <div className="flex">
        <Sidebar />
        <div className="flex-1 p-8 page-container">
          {/* Welcome Section */}
          <div className="mb-12 animate-slide-in-left">
            <h1 className="text-5xl font-bold text-gray-800 mb-2" style={{ textShadow: "0 2px 8px rgba(0, 0, 0, 0.1)" }}>
              Welcome back, <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">{user.name}</span>! 👋
            </h1>
            <p className="text-gray-600 text-lg" style={{ textShadow: "0 1px 4px rgba(0, 0, 0, 0.05)" }}>
              Ready to explore amazing events?
            </p>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="stat-card">
              <div className="relative z-10">
                <p className="text-sm font-semibold opacity-90 mb-1">Total Events</p>
                <p className="text-4xl font-bold">{dummyEvents.length}</p>
                <p className="text-xs opacity-75 mt-2">Across all clubs</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="relative z-10">
                <p className="text-sm font-semibold opacity-90 mb-1">Active Clubs</p>
                <p className="text-4xl font-bold">{dummyClubs.length}</p>
                <p className="text-xs opacity-75 mt-2">Ready to join</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="relative z-10">
                <p className="text-sm font-semibold opacity-90 mb-1">Your Registrations</p>
                <p className="text-4xl font-bold">{registeredEvents.length}</p>
                <p className="text-xs opacity-75 mt-2">Events joined</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="relative z-10">
                <p className="text-sm font-semibold opacity-90 mb-1">Upcoming Events</p>
                <p className="text-4xl font-bold">{upcomingEvents.length}</p>
                <p className="text-xs opacity-75 mt-2">Coming soon</p>
              </div>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="card-glass rounded-2xl p-8 mb-8 animate-slide-in-right">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                onClick={() => navigate("/events")}
                className="group relative btn-gradient shadow-lg hover:shadow-xl overflow-hidden"
              >
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
                <span className="relative">🎯 Browse Events</span>
              </button>
              <button
                onClick={() => navigate("/clubs")}
                className="group relative btn-gradient shadow-lg hover:shadow-xl overflow-hidden"
              >
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
                <span className="relative">👥 Explore Clubs</span>
              </button>
              <button
                onClick={() => navigate("/create-event")}
                className="group relative btn-gradient shadow-lg hover:shadow-xl overflow-hidden"
              >
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
                <span className="relative">➕ Create Event</span>
              </button>
            </div>
          </div>

          {/* Recent Events */}
          <div className="card-glass rounded-2xl p-8 animate-scale-in">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Upcoming Events</h2>
            <div className="space-y-3">
              {upcomingEvents.slice(0, 5).map((event, index) => (
                <div
                  key={event.id}
                  className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-blue-50 to-purple-50 border-l-4 border-gradient-to-b from-blue-500 to-purple-500 hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer"
                  style={{
                    animation: `slideInUp 0.5s ease-out ${index * 0.1}s backwards`,
                    borderLeft: `4px solid hsl(${220 - index * 20}, 70%, 50%)`,
                  }}
                  onClick={() => navigate(`/event/${event.id}`)}
                >
                  <div className="flex-1">
                    <p className="font-bold text-gray-800">{event.title}</p>
                    <p className="text-sm text-gray-600">
                      📍 {event.venue} • 📅{" "}
                      {new Date(event.date).toLocaleDateString()} • ⏰ {event.time}
                    </p>
                  </div>
                  <button className="btn-gradient text-sm shadow-lg">
                    View →
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
