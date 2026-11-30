import Link from "next/link";
import { Icon } from "@/components/ui/icon";

export default function NotFound() {
  return (
    <div className="not-found page-content">
      <span className="empty-state-icon">
        <Icon name="search" size={28} />
      </span>
      <p className="eyebrow">Página no encontrada</p>
      <h1>Esta ruta no forma parte de COLLA360.</h1>
      <p>Vuelve al inicio para continuar explorando la demostración.</p>
      <Link className="button button--primary" href="/">
        Volver al inicio
      </Link>
    </div>
  );
}
