import { Link } from "react-router-dom";

export default function ClubCard({ club }) {
  return (
    <Link to={`/club/${club.id}`}>
      <div className="group cursor-pointer h-full">
        <div className="card-glass rounded-2xl overflow-hidden transition-smooth hover:shadow-2xl animate-fade-in" style={{ boxShadow: "0 8px 24px rgba(139, 92, 246, 0.15), inset 0 1px 2px rgba(255, 255, 255, 0.8)" }}>
          {/* Image Container */}
          <div className="relative overflow-hidden h-56 bg-gradient-to-br from-slate-200 to-slate-300">
            <img
              src={club.image}
              alt={club.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent group-hover:from-black/70 transition-all duration-300" />

            {/* Badge */}
            <div className="absolute top-3 right-3 bg-white/95 backdrop-blur px-3 py-1 rounded-lg text-xs font-bold text-purple-600 shadow-lg group-hover:shadow-xl transform group-hover:-translate-y-1 transition-all" style={{ boxShadow: "0 4px 12px rgba(139, 92, 246, 0.3)" }}>
              {club.eventCount} Events
            </div>
          </div>

          {/* Content */}
          <div className="p-5">
            <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-purple-600 transition-colors">
              {club.name}
            </h3>

            <p className="text-sm text-gray-600 mb-4 line-clamp-3">
              {club.description}
            </p>

            <div className="space-y-3">
              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-3 text-center border border-blue-200 hover:shadow-lg hover:border-blue-400 transition-all transform group-hover:-translate-y-1" style={{ boxShadow: "0 4px 12px rgba(59, 130, 246, 0.2)" }}>
                  <p className="text-lg font-bold text-blue-600">
                    {club.members}
                  </p>
                  <p className="text-xs text-gray-600 font-semibold">Members</p>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-3 text-center border border-purple-200 hover:shadow-lg hover:border-purple-400 transition-all transform group-hover:-translate-y-1" style={{ boxShadow: "0 4px 12px rgba(139, 92, 246, 0.2)" }}>
                  <p className="text-lg font-bold text-purple-600">
                    {club.founded}
                  </p>
                  <p className="text-xs text-gray-600 font-semibold">Founded</p>
                </div>
                <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-lg p-3 text-center border border-pink-200 hover:shadow-lg hover:border-pink-400 transition-all transform group-hover:-translate-y-1" style={{ boxShadow: "0 4px 12px rgba(236, 72, 153, 0.2)" }}>
                  <p className="text-lg font-bold text-pink-600">
                    {club.eventCount}
                  </p>
                  <p className="text-xs text-gray-600 font-semibold">Events</p>
                </div>
              </div>

              {/* Email */}
              <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded-lg border border-gray-200 truncate">
                📧 {club.email}
              </div>

              {/* CTA Button */}
              <button className="w-full mt-4 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white py-2 rounded-lg font-semibold text-sm group-hover:shadow-lg transition-all transform group-hover:-translate-y-1 hover:shadow-xl" style={{ boxShadow: "0 6px 16px rgba(139, 92, 246, 0.3)" }}>
                Explore Club →
              </button>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
