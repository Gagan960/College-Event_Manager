import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { dummyEvents } from "../data/events";

export default function CreateEvent() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    club: "",
    date: "",
    time: "10:00 AM",
    venue: "",
    description: "",
    capacity: 100,
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
      navigate("/login");
    } else {
      setUser(JSON.parse(currentUser));
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.title ||
      !formData.club ||
      !formData.date ||
      !formData.venue ||
      !formData.description
    ) {
      setMessage("❌ All fields are required!");
      return;
    }

    // Get existing created events
    const createdEvents = JSON.parse(
      localStorage.getItem("createdEvents") || "[]"
    );

    const newEvent = {
      id: Math.max(...dummyEvents.map((e) => e.id), ...createdEvents.map((e) => e.id)) + 1,
      ...formData,
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop",
      registered: 0,
    };

    createdEvents.push(newEvent);
    localStorage.setItem("createdEvents", JSON.stringify(createdEvents));

    setMessage("✅ Event created successfully!");
    setTimeout(() => {
      navigate("/events");
    }, 1500);
  };

  if (!user) return null;

  const clubs = [
    "Tech Club",
    "Cultural Club",
    "Photography Club",
    "Entrepreneurship Club",
    "Sports Club",
    "Debate Club",
    "Film Club",
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-8 mt-20 ml-64">
          <div className="max-w-3xl mx-auto">
            {/* Page Header */}
            <div className="mb-8 animate-fade-in">
              <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Create Event
              </h1>
              <p className="text-gray-600 text-lg">
                Organize a new event for your club members
              </p>
            </div>

            {/* Form Card */}
            <div className="card-glass p-8 animate-scale-in">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Event Title */}
                <div className="form-group">
                  <label className="block text-gray-700 font-semibold mb-2">
                    Event Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className="input-modern"
                    placeholder="Enter an engaging event title"
                  />
                </div>

                {/* Club Selection */}
                <div className="form-group">
                  <label className="block text-gray-700 font-semibold mb-2">
                    Organizing Club
                  </label>
                  <select
                    name="club"
                    value={formData.club}
                    onChange={handleChange}
                    className="input-modern"
                  >
                    <option value="">Select a club</option>
                    {clubs.map((club) => (
                      <option key={club} value={club}>
                        {club}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Date and Time */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="form-group">
                    <label className="block text-gray-700 font-semibold mb-2">
                      Date
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="input-modern"
                    />
                  </div>

                  <div className="form-group">
                    <label className="block text-gray-700 font-semibold mb-2">
                      Time
                    </label>
                    <input
                      type="text"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className="input-modern"
                      placeholder="10:00 AM"
                    />
                  </div>
                </div>

                {/* Venue */}
                <div className="form-group">
                  <label className="block text-gray-700 font-semibold mb-2">
                    Venue
                  </label>
                  <input
                    type="text"
                    name="venue"
                    value={formData.venue}
                    onChange={handleChange}
                    className="input-modern"
                    placeholder="e.g., Main Auditorium, Campus Lawn"
                  />
                </div>

                {/* Capacity */}
                <div className="form-group">
                  <label className="block text-gray-700 font-semibold mb-2">
                    Event Capacity
                  </label>
                  <input
                    type="number"
                    name="capacity"
                    value={formData.capacity}
                    onChange={handleChange}
                    className="input-modern"
                    min="1"
                  />
                </div>

                {/* Description */}
                <div className="form-group">
                  <label className="block text-gray-700 font-semibold mb-2">
                    Event Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="6"
                    className="input-modern resize-none"
                    placeholder="Describe your event in detail..."
                  ></textarea>
                </div>

                {/* Message Alert */}
                {message && (
                  <div
                    className={`p-4 rounded-lg text-center font-semibold message-success ${
                      message.includes("✅")
                        ? "bg-green-100 text-green-800 border-l-4 border-green-500"
                        : "bg-red-100 text-red-800 border-l-4 border-red-500"
                    }`}
                  >
                    {message}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full btn-gradient py-3 text-lg font-semibold shadow-lg hover:shadow-xl mt-8"
                >
                  Create Event
                </button>
              </form>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
