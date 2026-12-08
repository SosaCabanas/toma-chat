
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Páginas públicas
import Home from "./pages/public/Home";

// Autenticación
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// Panel principal
import Dashboard from "./pages/private/Dashboard";

// Citas
import BookAppointment from "./pages/appointments/BookAppointment";
import MyAppointments from "./pages/appointments/MyAppointments";

// Administrador
import ManageAppointments from "./pages/admin/ManageAppointments";

// Profesional
import ProfessionalAppointments from "./pages/professional/ProfessionalAppointments";
import ProfessionalRecordEntry from "./pages/professional/ProfessionalRecordEntry";

// Expediente
import MyHealthRecord from "./pages/records/MyHealthRecord";

// Contexto y protección
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./routes/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>

          {/* PÁGINAS PÚBLICAS */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* CLIENTES */}
          <Route element={<ProtectedRoute allowedRoles={["patient"]} />}>
            <Route
              path="/appointments/book"
              element={<BookAppointment />}
            />

            <Route
              path="/appointments/mine"
              element={<MyAppointments />}
            />

            <Route
              path="/records"
              element={<MyHealthRecord />}
            />
          </Route>

          {/* ADMINISTRADORES */}
          <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
            <Route
              path="/admin/appointments"
              element={<ManageAppointments />}
            />
          </Route>

          {/* PROFESIONALES */}
          <Route element={<ProtectedRoute allowedRoles={["professional"]} />}>
            <Route
              path="/professional/appointments"
              element={<ProfessionalAppointments />}
            />

            <Route
              path="/professional/records/new"
              element={<ProfessionalRecordEntry />}
            />
          </Route>

          {/* DASHBOARD: TODOS LOS USUARIOS AUTENTICADOS */}
          <Route element={<ProtectedRoute />}>
            <Route
              path="/dashboard"
              element={<Dashboard />}
            />
          </Route>

          {/* PÁGINA NO ENCONTRADA */}
          <Route
            path="*"
            element={
              <div className="loading-page">
                <h1>404</h1>
                <p>Esta página no existe.</p>
              </div>
            }
          />

        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
