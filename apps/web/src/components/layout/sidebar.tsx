"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Brand } from "@/components/brand/brand";
import { Icon } from "@/components/ui/icon";
import { navigationGroups } from "@/lib/navigation";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <Brand />
        <div className="colla-switcher" role="group" aria-label="Colla activa">
          <span className="colla-avatar">CB</span>
          <span className="colla-switcher-copy">
            <strong>Colla Blaugrana</strong>
            <span>Espacio de trabajo</span>
          </span>
          <Icon name="chevron-right" size={15} />
        </div>
      </div>

      <nav className="sidebar-nav" aria-label="Navegación principal">
        {navigationGroups.map((group) => (
          <section className="nav-group" key={group.id} aria-labelledby={`nav-group-${group.id}`}>
            <p className="nav-label" id={`nav-group-${group.id}`}>{group.label}</p>
            {group.items.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  className={`nav-link${active ? " nav-link--active" : ""}`}
                  href={item.href}
                  key={item.id}
                  aria-current={active ? "page" : undefined}
                >
                  <Icon name={item.icon} />
                  <span>{item.label}</span>
                  {item.id === "tesoreria" && <span className="nav-count">3</span>}
                </Link>
              );
            })}
          </section>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-help">
          <span className="sidebar-help-icon">
            <Icon name="sparkles" size={18} />
          </span>
          <div>
            <strong>COLLA360 está creciendo</strong>
            <p>Versión visual de demostración.</p>
          </div>
        </div>
        <button className="profile-button" type="button" aria-label="Perfil de demostración de Laura Soler">
          <span className="avatar">LS</span>
          <span className="profile-copy">
            <strong>Laura Soler</strong>
            <span>Administradora · Demo</span>
          </span>
          <Icon name="chevron-right" size={16} />
        </button>
      </div>
    </aside>
  );
}
