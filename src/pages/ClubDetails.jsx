import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import EventCard from "../components/EventCard";
import { dummyClubs } from "../data/clubs";
import { dummyEvents } from "../data/events";

export default function ClubDetails() {
  const [user, setUser] = useState(null);
  const [club, setClub] = useState(null);
  const [clubEvents, setClubEvents] = useState([]);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
      navigate("/login");
    } else {
      setUser(JSON.parse(currentUser));
    }

    const foundClub = dummyClubs.find((c) => c.id === parseInt(id));
    setClub(foundClub);

    const events = dummyEvents.filter((e) => e.club === foundClub?.name);
    setClubEvents(events);
  }, [navigate, id]);

  if (!user || !club) return null;

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-purple-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-8 mt-20 ml-64">
          <div className="max-w-4xl mx-auto">
            {/* Back Button */}
            <button
              onClick={() => navigate("/clubs")}
              className="flex items-center gap-2 text-pink-600 hover:text-pink-800 font-semibold mb-8 group transition-colors"
            >
              <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Clubs
            </button>

            {/* Club Card */}
            <div className="card-glass overflow-hidden animate-scale-in mb-8">
              {/* Club Image */}
              <div className="relative h-80 overflow-hidden group">
                <img
                  src={club.image}
                  alt={club.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>

              {/* Club Details */}
              <div className="p-8">
                <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                  {club.name}
                </h1>
                <p className="text-gray-600 mb-6">Student Organization</p>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="stat-card from-blue-500 to-cyan-500 to-blue-600">
                    <p className="text-xs text-white/80 uppercase tracking-wide font-semibold">Members</p>
                    <p className="text-3xl font-bold text-white">{club.members}</p>
                  </div>
                  <div className="stat-card from-purple-500 to-pink-500 to-purple-600">
                    <p className="text-xs text-white/80 uppercase tracking-wide font-semibold">Founded</p>
                    <p className="text-3xl font-bold text-white">{club.founded}</p>
                  </div>
                  <div className="stat-card from-green-500 to-emerald-500 to-green-600">
                    <p className="text-xs text-white/80 uppercase tracking-wide font-semibold">Events</p>
                    <p className="text-3xl font-bold text-white">{clubEvents.length}</p>
                  </div>
                </div>

                {/* Description & Contact */}
                <div className="border-t border-gray-200 pt-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-4">About The Club</h2>
                  <p className="text-gray-700 text-lg leading-relaxed mb-6">
                    {club.description}
                  </p>

                  <div className="flex items-center gap-3 p-4 rounded-lg bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200/50">
                    <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                    <div>
                      <p className="text-xs text-gray-600 font-semibold uppercase">Contact</p>
                      <p className="text-gray-800 font-semibold">{club.email}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Club Events Section */}
            <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <h2 className="text-3xl font-bold text-gray-800 mb-2 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                Upcoming Events
              </h2>
              <p className="text-gray-600 mb-6">Events organized by {club.name}</p>
              
              {clubEvents.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {clubEvents.map((event, index) => (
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
                    No events yet
                  </h3>
                  <p className="text-gray-500">
                    Check back soon for upcoming events from this club
                  </p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
