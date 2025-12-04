import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import EventCard from "../components/EventCard";
import { dummyEvents } from "../data/events";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [registeredEvents, setRegisteredEvents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
      navigate("/login");
    } else {
      setUser(JSON.parse(currentUser));
    }

    const registered = JSON.parse(
      localStorage.getItem("registeredEvents") || "[]"
    );
    const events = dummyEvents.filter((e) => registered.includes(e.id));
    setRegisteredEvents(events);
  }, [navigate]);

  if (!user) return null;

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-8 mt-20 ml-64">
          <div className="max-w-4xl mx-auto">
            {/* Page Header */}
            <div className="mb-8 animate-fade-in">
              <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                My Profile
              </h1>
              <p className="text-gray-600 text-lg">
                Manage your account and registered events
              </p>
            </div>

            {/* User Info Card */}
            <div className="card-glass p-8 mb-8 animate-scale-in">
              <div className="flex items-center gap-6 mb-8">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
                  <span className="text-white text-3xl font-bold">{user.name.charAt(0).toUpperCase()}</span>
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-800">{user.name}</h2>
                  <p className="text-gray-600">{user.email}</p>
                </div>
              </div>

              {/* User Info Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-gradient-to-br from-blue-100 to-blue-50 border border-blue-200">
                  <p className="text-xs text-blue-600 uppercase tracking-wide font-semibold mb-1">Email</p>
                  <p className="text-gray-800 font-semibold text-sm">{user.email}</p>
                </div>
                <div className="p-4 rounded-lg bg-gradient-to-br from-purple-100 to-purple-50 border border-purple-200">
                  <p className="text-xs text-purple-600 uppercase tracking-wide font-semibold mb-1">Member Since</p>
                  <p className="text-gray-800 font-semibold text-sm">{new Date().toLocaleDateString()}</p>
                </div>
              </div>

              {/* Stats */}
              <div className="mt-6 pt-6 border-t border-gray-200 grid grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-blue-600">{registeredEvents.length}</p>
                  <p className="text-sm text-gray-600 mt-1">Events Registered</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-purple-600">5</p>
                  <p className="text-sm text-gray-600 mt-1">Clubs Joined</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-pink-600">12</p>
                  <p className="text-sm text-gray-600 mt-1">Events Attended</p>
                </div>
              </div>
            </div>

            {/* Registered Events Section */}
            <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <h2 className="text-3xl font-bold text-gray-800 mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                My Registered Events
              </h2>
              <p className="text-gray-600 mb-6">{registeredEvents.length} event{registeredEvents.length !== 1 ? "s" : ""} registered</p>

              {registeredEvents.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {registeredEvents.map((event, index) => (
                    <div
                      key={event.id}
                      style={{ animationDelay: `${index * 0.05}s` }}
                      className="animate-slide-in-up"
                    >
                      <EventCard event={event} />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="card-glass p-12 text-center animate-fade-in">
                  <svg
                    className="w-16 h-16 mx-auto mb-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <h3 className="text-2xl font-bold text-gray-700 mb-2">
                    No registered events
                  </h3>
                  <p className="text-gray-500 mb-6">
                    Start exploring and register for events
                  </p>
                  <button
                    onClick={() => navigate("/events")}
                    className="btn-gradient px-6 py-2"
                  >
                    Browse Events
                  </button>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
