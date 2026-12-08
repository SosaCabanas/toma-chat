
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  updateProfile,
  deleteUser,
  type User,
} from "firebase/auth";
import { doc, writeBatch } from "firebase/firestore";
import { auth, db } from "../../firebase";
import { HeartPulse, UserPlus } from "lucide-react";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Ingresa tu nombre completo.");
      return;
    }

    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    setLoading(true);

    let createdUser: User | null = null;

    try {
      const result = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      createdUser = result.user;

      await updateProfile(result.user, {
        displayName: name.trim(),
      });

      const batch = writeBatch(db);

      // Perfil del paciente
      const userRef = doc(db, "users", result.user.uid);

      batch.set(userRef, {
        uid: result.user.uid,
        name: name.trim(),
        email: email.trim(),
        role: "patient",
        createdAt: new Date().toISOString(),
      });

      // Expediente clínico vacío
      const healthRecordRef = doc(
        db,
        "healthRecords",
        result.user.uid
      );

      batch.set(healthRecordRef, {
        patientId: result.user.uid,
        patientName: name.trim(),
        allergies: [],
        medicalBackground: "",
        authorizedProfessionalIds: [],
        updatedAt: new Date().toISOString(),
      });

      await batch.commit();

      navigate("/dashboard");
    } catch (err: any) {
      if (createdUser) {
        try {
          await deleteUser(createdUser);
        } catch {
          // La eliminación puede fallar si la sesión ya no es válida.
        }
      }

      if (err.code === "auth/email-already-in-use") {
        setError("Este correo ya está registrado.");
      } else if (err.code === "auth/invalid-email") {
        setError("El correo electrónico no es válido.");
      } else if (err.code === "auth/weak-password") {
        setError("La contraseña es demasiado débil.");
      } else if (err.code === "permission-denied") {
        setError(
          "No tienes permisos para completar el registro. Intenta nuevamente."
        );
      } else {
        setError("No se pudo crear la cuenta. Intenta nuevamente.");
      }
    } finally {
      setLoading(false);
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
            <UserPlus size={24} />
          </span>

          <h1>Crea tu cuenta</h1>
          <p>Comienza a cuidar tu bienestar con VITALIS.</p>
        </div>

        <form onSubmit={handleRegister} className="auth-form">
          <label htmlFor="name">Nombre completo</label>
          <input
            id="name"
            type="text"
            placeholder="Tu nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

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
            placeholder="Mínimo 6 caracteres"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />

          <label htmlFor="confirmPassword">
            Confirmar contraseña
          </label>

          <input
            id="confirmPassword"
            type="password"
            placeholder="Repite tu contraseña"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            minLength={6}
          />

          {error && <p className="auth-error">{error}</p>}

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading ? "Creando cuenta..." : "Crear cuenta"}
          </button>
        </form>

        <p className="auth-switch">
          ¿Ya tienes una cuenta? <Link to="/login">Inicia sesión</Link>
        </p>

        <p className="auth-legal">
          Al registrarte, aceptas los términos y el aviso de privacidad de
          VITALIS.
        </p>
      </section>
    </main>
  );
}
