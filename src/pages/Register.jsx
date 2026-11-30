import { useLocation, useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import Loader from "../components/Loader";
import StatusMessage from "../components/StatusMessage";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { user, authLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from ?? "/";

  if (authLoading) return <Loader text="Verificando tu sesión…" />;

  if (user) {
    return (
      <StatusMessage
        type="success"
        title="Ya tenés una sesión activa"
        text={`Estás conectado como ${user.email}.`}
        action={{ to: from, label: from === "/checkout" ? "Continuar con la compra" : "Ir a la tienda" }}
      />
    );
  }

  return (
    <section className="auth">
      <div className="panel panel--narrow">
        <h1>Crear cuenta</h1>
        <p className="muted">Registrate con tu email para poder comprar.</p>
        <AuthForm
          mode="register"
          redirectState={location.state}
          onSuccess={() => navigate(from, { replace: true })}
        />
      </div>
    </section>
  );
}
