import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import EventCard from "../components/EventCard";
import { dummyEvents } from "../data/events";
import { dummyClubs } from "../data/clubs";

export default function Events() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterClub, setFilterClub] = useState("");
  const [allEvents, setAllEvents] = useState(dummyEvents);
  const [filteredEvents, setFilteredEvents] = useState(dummyEvents);

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
      navigate("/login");
    } else {
      setUser(JSON.parse(currentUser));
    }
  }, [navigate]);

  // Load user-created events from localStorage and merge with dummy events
  useEffect(() => {
    try {
      const created = JSON.parse(localStorage.getItem("createdEvents") || "[]");
      const merged = [...dummyEvents, ...created];
      setAllEvents(merged);
      setFilteredEvents(merged);
    } catch (err) {
      setAllEvents(dummyEvents);
      setFilteredEvents(dummyEvents);
    }
  }, []);

  useEffect(() => {
    let filtered = allEvents;

    if (searchTerm) {
      filtered = filtered.filter(
        (e) =>
          e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          e.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterClub) {
      filtered = filtered.filter((e) => e.club === filterClub);
    }

    setFilteredEvents(filtered);
  }, [searchTerm, filterClub]);

  if (!user) return null;

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-8 mt-20 ml-64">
          <div className="max-w-6xl mx-auto">
            {/* Page Header */}
            <div className="mb-8 animate-fade-in">
              <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Discover Events
              </h1>
              <p className="text-gray-600 text-lg">
                Explore amazing events happening on campus
              </p>
            </div>

            {/* Search and Filter Section */}
            <div className="card-glass p-6 mb-8 animate-slide-in-up" style={{ animationDelay: "0.1s" }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Search Input */}
                <div className="relative">
                  <svg
                    className="absolute left-4 top-3.5 w-5 h-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search events by name or description..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="input-modern pl-12 w-full"
                  />
                </div>

                {/* Filter Dropdown */}
                <select
                  value={filterClub}
                  onChange={(e) => setFilterClub(e.target.value)}
                  className="input-modern"
                >
                  <option value="">All Clubs</option>
                  {dummyClubs.map((club) => (
                    <option key={club.id} value={club.name}>
                      {club.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Results Info */}
            <div className="mb-6 flex items-center justify-between animate-slide-in-up" style={{ animationDelay: "0.2s" }}>
              <p className="text-gray-600 font-semibold">
                {filteredEvents.length} event{filteredEvents.length !== 1 ? "s" : ""} found
              </p>
            </div>

            {/* Events Grid */}
            {filteredEvents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEvents.map((event, index) => (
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
                  No events found
                </h3>
                <p className="text-gray-500 mb-6">
                  Try adjusting your search or filter criteria
                </p>
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setFilterClub("");
                  }}
                  className="btn-gradient px-6 py-2"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
