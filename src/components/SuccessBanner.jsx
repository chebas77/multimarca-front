/**
 * message: string | null — normalmente el texto que puso la página tras un
 * create/update/delete exitoso (ver useCrudFeedback). No renderiza nada si
 * message es null/undefined.
 */
export default function SuccessBanner({ message }) {
  if (!message) return null;

  return <p className="banner banner-success">{message}</p>;
}
