import { Link } from "react-router-dom";

export default function EventCard({ event }) {
  const eventDate = new Date(event.date);
  const formattedDate = eventDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

  const registrationPercentage = (event.registered / event.capacity) * 100;

  return (
    <Link to={`/event/${event.id}`}>
      <div className="group cursor-pointer h-full">
        <div className="card-glass rounded-2xl overflow-hidden transition-smooth hover:shadow-2xl animate-fade-in" style={{ boxShadow: "0 8px 24px rgba(59, 130, 246, 0.15), inset 0 1px 2px rgba(255, 255, 255, 0.8)" }}>
          {/* Image Container */}
          <div className="relative overflow-hidden h-56 bg-gradient-to-br from-slate-200 to-slate-300">
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent group-hover:from-black/70 transition-all duration-300" />

            {/* Date Badge */}
            <div className="absolute top-3 left-3 bg-white/95 backdrop-blur px-3 py-1 rounded-lg text-xs font-bold text-blue-600 shadow-lg hover:shadow-xl transform group-hover:-translate-y-1 transition-all" style={{ boxShadow: "0 4px 12px rgba(59, 130, 246, 0.3)" }}>
              {formattedDate}
            </div>

            {/* Club Badge */}
            <div className="absolute top-3 right-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 rounded-lg text-xs font-semibold shadow-lg group-hover:shadow-xl transform group-hover:-translate-y-1 transition-all" style={{ boxShadow: "0 4px 12px rgba(59, 130, 246, 0.4), 0 0 16px rgba(139, 92, 246, 0.3)" }}>
              {event.club}
            </div>
          </div>

          {/* Content */}
          <div className="p-5">
            <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
              {event.title}
            </h3>

            <div className="space-y-3">
              {/* Info Items */}
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span>⏰</span>
                <span className="font-medium">{event.time}</span>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span>📍</span>
                <span className="font-medium truncate">{event.venue}</span>
              </div>

              <p className="text-sm text-gray-500 line-clamp-2">
                {event.description}
              </p>

              {/* Progress Bar */}
              <div className="mt-4 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-gray-700">Registration</span>
                  <span className="text-blue-600 font-bold">
                    {Math.round(registrationPercentage)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden shadow-inner">
                  <div
                      className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 h-full rounded-full transition-all duration-500 shadow-lg"
                    style={{ width: `${registrationPercentage}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500">
                  {event.registered}/{event.capacity} Registered
                </p>
              </div>

              {/* CTA Button */}
              <button className="w-full mt-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white py-2 rounded-lg font-semibold text-sm group-hover:shadow-lg transition-all transform group-hover:-translate-y-1 hover:shadow-xl" style={{ boxShadow: "0 6px 16px rgba(59, 130, 246, 0.3)" }}>
                View Details →
              </button>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
