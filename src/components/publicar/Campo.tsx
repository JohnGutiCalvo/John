export function Campo({
  id,
  etiqueta,
  error,
  ayuda,
  requerido,
  children,
}: {
  id: string;
  etiqueta: string;
  error?: string;
  ayuda?: string;
  requerido?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="etiqueta">
        {etiqueta}
        {requerido && (
          <span aria-hidden className="ml-0.5 text-rose-500">
            *
          </span>
        )}
      </label>
      {children}
      {error ? (
        <p className="error" role="alert">
          <span aria-hidden>⚠</span>
          {error}
        </p>
      ) : (
        ayuda && <p className="ayuda">{ayuda}</p>
      )}
    </div>
  );
}
