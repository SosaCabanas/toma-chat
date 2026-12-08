import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth } from "../../firebase";
import { HeartPulse, LogIn } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      navigate("/dashboard");
    } catch {
      setError("Correo o contraseña incorrectos.");
    } finally {
      setLoading(false);
    }
  }

  async function handleForgotPassword() {
    setError("");
    setMessage("");

    if (!email.trim()) {
      setError("Escribe tu correo para recuperar tu contraseña.");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email.trim());
      setMessage("Si el correo está registrado, recibirás un enlace para restablecer tu contraseña.");
    } catch {
      setError("No se pudo enviar el correo. Revisa la dirección e inténtalo de nuevo.");
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <Link to="/" className="auth-logo">
          <HeartPulse size={28} />
          <span>VITALIS</span>
        </Link>

        <div className="auth-heading">
          <span className="auth-icon">
            <LogIn size={24} />
          </span>
          <h1>Bienvenido de nuevo</h1>
          <p>Ingresa a tu espacio de bienestar.</p>
        </div>

        <form onSubmit={handleLogin} className="auth-form">
          <label htmlFor="email">Correo electrónico</label>
          <input
            id="email"
            type="email"
            placeholder="correo@ejemplo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            type="password"
            placeholder="Tu contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="button"
            className="auth-forgot"
            onClick={handleForgotPassword}
          >
            ¿Olvidaste tu contraseña?
          </button>

          {error && <p className="auth-error">{error}</p>}
          {message && <p className="auth-success">{message}</p>}

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? "Iniciando sesión..." : "Iniciar sesión"}
          </button>
        </form>

        <p className="auth-switch">
          ¿No tienes una cuenta? <Link to="/register">Regístrate</Link>
        </p>
      </section>
    </main>
  );
}