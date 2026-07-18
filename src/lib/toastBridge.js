// Puente entre código que no es un componente React (los interceptores de
// axios en api.js) y el <ToastProvider> que sí lo es. ToastProvider se
// registra a sí mismo al montar; api.js solo llama a emitToast(...) sin
// necesitar hooks.
let manejador = null;

export function registrarManejadorDeToasts(fn) {
  manejador = fn;
}

export function emitToast(message, variant = 'success') {
  if (manejador) {
    manejador(message, variant);
  }
}

// Códigos que representan una regla de negocio no cumplida / dato inválido
// del lado del cliente: color de advertencia. Todo lo demás (5xx, o
// status === null = ni siquiera hubo respuesta) es un fallo real: color de
// error. Usado tanto por el toast automático de errores como por cualquier
// otro lugar que necesite el mismo criterio.
const CODIGOS_ADVERTENCIA = new Set([400, 401, 403, 404, 409]);

export function variantePara(status) {
  return CODIGOS_ADVERTENCIA.has(status) ? 'warning' : 'error';
}
