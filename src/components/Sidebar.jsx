import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { path: "/dashboard", icon: "📊", label: "Dashboard" },
    { path: "/events", icon: "🎯", label: "Events" },
    { path: "/clubs", icon: "👥", label: "Clubs" },
    { path: "/create-event", icon: "➕", label: "Create Event" },
    { path: "/profile", icon: "👤", label: "Profile" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <aside
      className="w-64 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 min-h-screen p-6 shadow-2xl sticky top-0"
      style={{ boxShadow: "inset -1px 0 0 rgba(139, 92, 246, 0.1), 0 0 30px rgba(59, 130, 246, 0.15)" }}
    >
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-white mb-8 pl-4 animate-fade-in">
          📍 Menu
        </h2>

        {menuItems.map((item, index) => (
          <Link
            key={item.path}
            to={item.path}
            className={`block px-4 py-3 rounded-xl font-medium transition-all duration-300 group overflow-hidden relative ${
              isActive(item.path)
                  ? "bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white shadow-xl"
                : "text-gray-300 hover:text-white"
            }`}
            style={{
              boxShadow: isActive(item.path)
                ? "0 8px 24px rgba(59, 130, 246, 0.4), 0 0 16px rgba(139, 92, 246, 0.3)"
                : "none",
              animation: `slideInLeft 0.5s ease-out ${index * 0.1}s backwards`,
            }}
          >
            <div className="relative flex items-center gap-3">
              <span className="text-xl transition-transform group-hover:scale-125">
                {item.icon}
              </span>
              <span>{item.label}</span>
              {isActive(item.path) && (
                <div className="absolute right-0 top-0 w-1 h-full bg-gradient-to-b from-white to-blue-300 rounded-full animate-pulse" style={{ boxShadow: "0 0 12px rgba(255, 255, 255, 0.8)" }} />
              )}
            </div>
            {!isActive(item.path) && (
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
            )}
          </Link>
        ))}
      </div>

      {/* Decorative element */}
      <div className="mt-12 p-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl border border-blue-500/40 hover:border-blue-500/60 transition-all" style={{ boxShadow: "0 0 20px rgba(59, 130, 246, 0.2), inset 0 1px 2px rgba(255, 255, 255, 0.1)" }}>
        <p className="text-xs text-gray-400 text-center">
          ✨ Manage your events with ease
        </p>
      </div>
    </aside>
  );
}
