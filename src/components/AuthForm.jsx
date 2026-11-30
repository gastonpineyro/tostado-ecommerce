import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getAuthErrorMessage } from "../utils/authErrors";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Formulario reutilizable para login y registro.
// mode: "login" | "register". onSuccess se ejecuta después de autenticar.
export default function AuthForm({ mode = "login", onSuccess, redirectState }) {
  const { login, register } = useAuth();
  const isRegister = mode === "register";

  const [values, setValues] = useState({ email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const validate = () => {
    if (!values.email.trim() || !values.password) return "Completá el email y la contraseña.";
    if (!EMAIL_RE.test(values.email.trim())) return "El email no tiene un formato válido.";
    if (isRegister && values.password.length < 6)
      return "La contraseña debe tener al menos 6 caracteres.";
    if (isRegister && values.password !== values.confirm) return "Las contraseñas no coinciden.";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const email = values.email.trim();
      if (isRegister) await register(email, values.password);
      else await login(email, values.password);
      onSuccess?.();
    } catch (err) {
      setError(getAuthErrorMessage(err));
      setSubmitting(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <label className="field">
        <span>Email</span>
        <input
          type="email"
          name="email"
          autoComplete="email"
          value={values.email}
          onChange={handleChange}
          placeholder="tu@email.com"
          required
        />
      </label>

      <label className="field">
        <span>Contraseña</span>
        <input
          type="password"
          name="password"
          autoComplete={isRegister ? "new-password" : "current-password"}
          value={values.password}
          onChange={handleChange}
          placeholder={isRegister ? "Mínimo 6 caracteres" : ""}
          required
        />
      </label>

      {isRegister && (
        <label className="field">
          <span>Repetí la contraseña</span>
          <input
            type="password"
            name="confirm"
            autoComplete="new-password"
            value={values.confirm}
            onChange={handleChange}
            required
          />
        </label>
      )}

      {error && (
        <p className="notice notice--error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="btn btn--primary btn--lg btn--block" disabled={submitting}>
        {submitting
          ? isRegister
            ? "Creando cuenta…"
            : "Ingresando…"
          : isRegister
            ? "Crear cuenta"
            : "Iniciar sesión"}
      </button>

      <p className="form__switch">
        {isRegister ? (
          <>
            ¿Ya tenés cuenta?{" "}
            <Link to="/login" state={redirectState}>
              Iniciá sesión
            </Link>
          </>
        ) : (
          <>
            ¿No tenés cuenta?{" "}
            <Link to="/register" state={redirectState}>
              Registrate
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
