import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ClubCard from "../components/ClubCard";
import { dummyClubs } from "../data/clubs";

export default function Clubs() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredClubs, setFilteredClubs] = useState(dummyClubs);

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
      navigate("/login");
    } else {
      setUser(JSON.parse(currentUser));
    }
  }, [navigate]);

  useEffect(() => {
    const filtered = dummyClubs.filter((club) =>
      club.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredClubs(filtered);
  }, [searchTerm]);

  if (!user) return null;

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-8 mt-20 ml-64">
          <div className="max-w-6xl mx-auto">
            {/* Page Header */}
            <div className="mb-8 animate-fade-in">
              <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent">
                Explore Clubs
              </h1>
              <p className="text-gray-600 text-lg">
                Join clubs and connect with like-minded students
              </p>
            </div>

            {/* Search Bar */}
            <div className="card-glass p-6 mb-8 animate-slide-in-up" style={{ animationDelay: "0.1s" }}>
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
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-modern pl-12 w-full"
                  placeholder="Search clubs by name..."
                />
              </div>
            </div>

            {/* Results Info */}
            <div className="mb-6 flex items-center justify-between animate-slide-in-up" style={{ animationDelay: "0.2s" }}>
              <p className="text-gray-600 font-semibold">
                {filteredClubs.length} club{filteredClubs.length !== 1 ? "s" : ""} found
              </p>
            </div>

            {/* Clubs Grid */}
            {filteredClubs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredClubs.map((club, index) => (
                  <div
                    key={club.id}
                    style={{ animationDelay: `${index * 0.05}s` }}
                    className="animate-slide-in-up"
                  >
                    <ClubCard club={club} />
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
                  No clubs found
                </h3>
                <p className="text-gray-500 mb-6">
                  Try adjusting your search criteria
                </p>
                <button
                  onClick={() => setSearchTerm("")}
                  className="btn-gradient px-6 py-2"
                >
                  Clear Search
                </button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
