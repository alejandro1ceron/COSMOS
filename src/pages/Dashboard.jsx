import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import IssWidget from "../components/IssWidget";
import NasaPhoto from "../components/NasaPhoto";
import { useTranslation } from "../context/I18nContext";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { t, setLocale, locale } = useTranslation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-white p-8">
      {}
      <header className="flex justify-between items-center bg-[#161b22] p-6 rounded-xl border border-gray-800 shadow-2xl mb-10">
        <h1 className="text-2xl font-bold flex items-center gap-3">
          <span className="text-3xl">🌌</span>
          <div className="flex flex-col">
            <span className="text-xs text-gray-500 uppercase tracking-widest font-mono">
              Helios Deck
            </span>
            <span className="text-blue-400">
              {t("welcome")} {user?.name || "Alejandro"}
            </span>
          </div>
        </h1>

        <div className="flex items-center gap-4">
          {}
          <button
            onClick={() => setLocale(locale === "es" ? "en" : "es")}
            className="px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white rounded-lg transition-all text-sm font-medium shadow-sm"
          >
            {locale === "es" ? "🇺🇸 EN" : "🇪🇸 ES"}
          </button>

          {}
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-900/20 hover:bg-red-900/40 text-red-400 border border-red-900/50 rounded-lg transition-all text-sm font-medium"
          >
            {t("logout")}
          </button>
        </div>
      </header>

      {}
      <main className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="transform transition-hover hover:scale-[1.01]">
          <IssWidget />
        </div>
        <div className="transform transition-hover hover:scale-[1.01]">
          <NasaPhoto />
        </div>
      </main>
    </div>
  );
}
