import { useLocation, useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import Loader from "../components/Loader";
import StatusMessage from "../components/StatusMessage";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { user, authLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from ?? "/";

  if (authLoading) return <Loader text="Verificando tu sesión…" />;

  if (user) {
    return (
      <StatusMessage
        type="success"
        title="Ya iniciaste sesión"
        text={`Estás conectado como ${user.email}.`}
        action={{ to: from, label: from === "/checkout" ? "Continuar con la compra" : "Ir a la tienda" }}
      />
    );
  }

  return (
    <section className="auth">
      <div className="panel panel--narrow">
        <h1>Iniciar sesión</h1>
        <p className="muted">Ingresá con tu email y contraseña.</p>
        <AuthForm
          mode="login"
          redirectState={location.state}
          onSuccess={() => navigate(from, { replace: true })}
        />
      </div>
    </section>
  );
}
