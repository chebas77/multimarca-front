// Códigos que representan una regla de negocio no cumplida / dato inválido
// del lado del cliente (400/401/403/404/409): color de advertencia.
// Todo lo demás (5xx, o status === null = ni siquiera hubo respuesta) es un
// fallo real (servidor/BD/red caída), no algo que el usuario pueda corregir:
// color de error.
const CODIGOS_ADVERTENCIA = new Set([400, 401, 403, 404, 409]);

function variantePara(status) {
  return CODIGOS_ADVERTENCIA.has(status) ? 'warning' : 'error';
}

/**
 * error: { status, message } — normalmente viene de parseApiError (src/lib/api.js).
 * No renderiza nada si error es null/undefined.
 */
export default function ErrorBanner({ error }) {
  if (!error) return null;

  return <p className={`banner banner-${variantePara(error.status)}`}>{error.message}</p>;
}
