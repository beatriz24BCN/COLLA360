export default function ModuleLoading() {
  return (
    <div className="page-content module-loading" aria-label="Cargando módulo" role="status">
      <span className="skeleton skeleton--eyebrow" />
      <span className="skeleton skeleton--title" />
      <span className="skeleton skeleton--copy" />
      <div className="skeleton skeleton--panel" />
    </div>
  );
}
