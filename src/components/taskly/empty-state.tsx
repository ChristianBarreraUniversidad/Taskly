export function EmptyState({ filtered = false }: { filtered?: boolean }) {
  return (
    <div className="empty-state">
      <svg className="empty-illustration" viewBox="0 0 180 155" aria-hidden="true">
        <path className="outline" d="M26 127H151M31 118H39M146 43H155M150 39V47" />
        <rect
          className="paper-back"
          x="47"
          y="23"
          width="88"
          height="110"
          rx="8"
          transform="rotate(-12 91 78)"
        />
        <rect
          className="paper"
          x="52"
          y="20"
          width="83"
          height="110"
          rx="8"
          transform="rotate(7 94 75)"
        />
        <g transform="rotate(7 94 75)">
          <rect className="paper" x="77" y="14" width="32" height="14" rx="4" />
          <rect className="outline" x="66" y="45" width="12" height="12" rx="3" />
          <path className="check" d="m69 50 3 3 5-6" />
          <path className="line" d="M88 49H118M88 56H107" />
          <rect className="outline" x="66" y="69" width="12" height="12" rx="3" />
          <path className="line" d="M88 73H118M88 80H112" />
          <rect className="outline" x="66" y="93" width="12" height="12" rx="3" />
          <path className="line" d="M88 97H118M88 104H103" />
        </g>
        <circle className="accent" cx="135" cy="118" r="19" />
        <path className="on-accent" d="M135 110V126M127 118H143" />
        <path className="check" d="M29 57H37M33 53V61" />
        <circle className="outline" cx="146" cy="24" r="3" />
      </svg>
      <h3>{filtered ? "Nada por aquí, por ahora" : "Todo comienza con una tarea"}</h3>
      <p>
        {filtered
          ? "No hay actividades en este filtro. Puedes consultar las demás en Todas."
          : "Tu próximo gran día empieza con un pequeño paso. Agrega tu primera actividad."}
      </p>
    </div>
  );
}
