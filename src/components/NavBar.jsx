import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import CartWidget from "./CartWidget";
import { useAuth } from "../context/AuthContext";
import { CATEGORIES } from "../utils/format";

export default function NavBar() {
  const { user, authLoading, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const navigate = useNavigate();
  const close = () => setOpen(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
      close();
      navigate("/");
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="brand" onClick={close}>
          <img src="/favicon.svg" alt="" width="32" height="32" />
          <span>Tostado</span>
        </Link>

        <button
          type="button"
          className="navbar__toggle"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`navbar__menu ${open ? "is-open" : ""}`} aria-label="Principal">
          <ul className="navbar__links">
            <li>
              <NavLink to="/" end onClick={close}>
                Todo
              </NavLink>
            </li>
            {CATEGORIES.map((cat) => (
              <li key={cat.id}>
                <NavLink to={`/category/${cat.id}`} onClick={close}>
                  {cat.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="navbar__session">
            {authLoading ? (
              <span className="navbar__user muted">Verificando sesión…</span>
            ) : user ? (
              <>
                <span className="navbar__user" title={user.email}>
                  {user.email}
                </span>
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={handleLogout}
                  disabled={loggingOut}
                >
                  {loggingOut ? "Saliendo…" : "Cerrar sesión"}
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn--ghost btn--sm" onClick={close}>
                  Ingresar
                </Link>
                <Link to="/register" className="btn btn--primary btn--sm" onClick={close}>
                  Crear cuenta
                </Link>
              </>
            )}
          </div>
        </nav>

        <CartWidget onClick={close} />
      </div>
    </header>
  );
}
