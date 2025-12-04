import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { dummyEvents } from "../data/events";

export default function EventDetails() {
  const [user, setUser] = useState(null);
  const [event, setEvent] = useState(null);
  const [isRegistered, setIsRegistered] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
      navigate("/login");
    } else {
      setUser(JSON.parse(currentUser));
    }

    const foundEvent = dummyEvents.find((e) => e.id === parseInt(id));
    setEvent(foundEvent);

    const registeredEvents = JSON.parse(
      localStorage.getItem("registeredEvents") || "[]"
    );
    setIsRegistered(registeredEvents.includes(parseInt(id)));
  }, [navigate, id]);

  const handleRegister = () => {
    const registeredEvents = JSON.parse(
      localStorage.getItem("registeredEvents") || "[]"
    );

    if (registeredEvents.includes(event.id)) {
      setMessage("You're already registered for this event!");
      return;
    }

    registeredEvents.push(event.id);
    localStorage.setItem("registeredEvents", JSON.stringify(registeredEvents));
    setIsRegistered(true);
    setMessage("✅ Successfully registered for the event!");

    setTimeout(() => setMessage(""), 3000);
  };

  const handleUnregister = () => {
    const registeredEvents = JSON.parse(
      localStorage.getItem("registeredEvents") || "[]"
    );
    const filtered = registeredEvents.filter((e) => e !== event.id);
    localStorage.setItem("registeredEvents", JSON.stringify(filtered));
    setIsRegistered(false);
    setMessage("❌ Unregistered from the event!");

    setTimeout(() => setMessage(""), 3000);
  };

  if (!user || !event) return null;

  const eventDate = new Date(event.date);
  const formattedDate = eventDate.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const registrationPercentage = (event.registered / event.capacity) * 100;

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-8 mt-20 ml-64">
          <div className="max-w-4xl mx-auto">
            {/* Back Button */}
            <button
              onClick={() => navigate("/events")}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold mb-8 group transition-colors"
            >
              <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Events
            </button>

            {/* Event Card */}
            <div className="card-glass overflow-hidden animate-scale-in">
              {/* Event Image with Overlay */}
              <div className="relative h-96 overflow-hidden group">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>

              {/* Event Details */}
              <div className="p-8">
                <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {event.title}
                </h1>
                <p className="text-gray-600 mb-6 font-semibold">{event.club}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  {/* Event Information */}
                  <div className="space-y-4">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Event Information</h2>
                    
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-blue-50 border border-blue-200">
                      <span className="text-2xl">📅</span>
                      <div>
                        <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold">Date</p>
                        <p className="text-gray-800 font-semibold">{formattedDate}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 rounded-lg bg-purple-50 border border-purple-200">
                      <span className="text-2xl">⏰</span>
                      <div>
                        <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold">Time</p>
                        <p className="text-gray-800 font-semibold">{event.time}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 rounded-lg bg-pink-50 border border-pink-200">
                      <span className="text-2xl">📍</span>
                      <div>
                        <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold">Venue</p>
                        <p className="text-gray-800 font-semibold">{event.venue}</p>
                      </div>
                    </div>
                  </div>

                  {/* Registration Section */}
                  <div>
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Registration</h2>

                    <div className="card-glass p-6 mb-6 border border-blue-200/50 bg-white/50">
                      <div className="flex justify-between items-center mb-3">
                        <p className="font-semibold text-gray-800">Capacity</p>
                        <p className="text-sm font-bold text-blue-600">{event.registered}/{event.capacity}</p>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500 bg-gradient-to-r from-blue-500 to-purple-500"
                          style={{ width: `${Math.min(registrationPercentage, 100)}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-600 mt-2">
                        {Math.round(registrationPercentage)}% capacity filled
                      </p>
                    </div>

                    {message && (
                      <div
                        className={`p-4 rounded-lg text-center font-semibold mb-4 border-l-4 message-success ${
                          message.includes("✅")
                            ? "bg-green-100 text-green-800 border-l-green-500"
                            : "bg-red-100 text-red-800 border-l-red-500"
                        }`}
                      >
                        {message}
                      </div>
                    )}

                    <button
                      onClick={isRegistered ? handleUnregister : handleRegister}
                      className={`w-full font-bold py-3 px-6 rounded-lg transition-all duration-300 text-white shadow-lg hover:shadow-xl ${
                        isRegistered
                          ? "bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700"
                          : "btn-gradient"
                      }`}
                    >
                      {isRegistered ? "🚫 Unregister from Event" : "✅ Register for Event"}
                    </button>

                    {isRegistered && (
                      <p className="text-green-600 font-semibold text-center mt-4 flex items-center justify-center gap-2">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        You are registered for this event
                      </p>
                    )}
                  </div>
                </div>

                {/* Description */}
                <div className="border-t border-gray-200 pt-8">
                  <h2 className="text-xl font-bold text-gray-800 mb-4">About This Event</h2>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
