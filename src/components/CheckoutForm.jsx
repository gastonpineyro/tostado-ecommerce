import { useState } from "react";

const FIELDS = [
  { name: "name", label: "Nombre y apellido", autoComplete: "name", required: true },
  { name: "phone", label: "Teléfono", autoComplete: "tel", type: "tel", required: true },
  { name: "address", label: "Dirección de entrega", autoComplete: "street-address", required: true },
  { name: "city", label: "Localidad", autoComplete: "address-level2", required: true },
  { name: "zip", label: "Código postal", autoComplete: "postal-code", required: true },
];

const PHONE_RE = /^[0-9+\s()-]{8,20}$/;

export default function CheckoutForm({ email, total, submitting, error, onSubmit }) {
  const [values, setValues] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    zip: "",
    notes: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const next = {};
    FIELDS.forEach(({ name, required }) => {
      if (required && !values[name].trim()) next[name] = "Este campo es obligatorio.";
    });
    if (values.phone.trim() && !PHONE_RE.test(values.phone.trim()))
      next.phone = "Ingresá un teléfono válido (solo números, al menos 8).";
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const buyer = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.trim()]));
    onSubmit(buyer);
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <label className="field">
        <span>Email de la cuenta</span>
        <input type="email" value={email} readOnly disabled />
      </label>

      <div className="form__grid">
        {FIELDS.map(({ name, label, autoComplete, type = "text" }) => (
          <label key={name} className={`field ${name === "address" ? "field--wide" : ""}`}>
            <span>
              {label} <abbr title="obligatorio">*</abbr>
            </span>
            <input
              type={type}
              name={name}
              autoComplete={autoComplete}
              value={values[name]}
              onChange={handleChange}
              aria-invalid={Boolean(errors[name])}
              disabled={submitting}
            />
            {errors[name] && <small className="field__error">{errors[name]}</small>}
          </label>
        ))}
        <label className="field field--wide">
          <span>Indicaciones para la entrega (opcional)</span>
          <textarea
            name="notes"
            rows="2"
            value={values.notes}
            onChange={handleChange}
            disabled={submitting}
          />
        </label>
      </div>

      {error && (
        <p className="notice notice--error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="btn btn--primary btn--lg btn--block" disabled={submitting}>
        {submitting ? "Generando tu orden…" : `Confirmar compra · ${total}`}
      </button>
    </form>
  );
}
