import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    login({ name: "Alejandro", role: "Admin" });
    navigate("/dashboard");
  };

  return (
    <div style={{ color: "white", textAlign: "center", padding: "100px" }}>
      <h1>🛰️ HELIOS DECK</h1>
      <p>Inicia sesión para ver las señales cósmicas</p>
      <form onSubmit={handleLogin}>
        <button
          type="submit"
          className="mt-6 px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-full shadow-lg transform transition hover:scale-105 active:scale-95"
        >
          Entrar al Sistema
        </button>
      </form>
    </div>
  );
}
