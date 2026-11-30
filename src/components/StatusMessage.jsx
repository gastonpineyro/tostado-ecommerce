import { Link } from "react-router-dom";

// Mensaje genérico para estados vacíos, errores y confirmaciones
export default function StatusMessage({ type = "info", title, text, action, children }) {
  return (
    <section className={`status status--${type}`} role={type === "error" ? "alert" : undefined}>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
      {children}
      {action &&
        (action.to ? (
          <Link to={action.to} className="btn btn--primary">
            {action.label}
          </Link>
        ) : (
          <button type="button" className="btn btn--primary" onClick={action.onClick}>
            {action.label}
          </button>
        ))}
    </section>
  );
}
