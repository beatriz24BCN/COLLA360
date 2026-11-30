export function DemoBadge({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`demo-badge${compact ? " demo-badge--compact" : ""}`}>
      <span aria-hidden="true" />
      {compact ? "Demo" : "Datos de demostración"}
    </span>
  );
}
