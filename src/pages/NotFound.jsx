import StatusMessage from "../components/StatusMessage";

export default function NotFound() {
  return (
    <StatusMessage
      title="Página no encontrada"
      text="La dirección que ingresaste no existe."
      action={{ to: "/", label: "Volver al inicio" }}
    />
  );
}
