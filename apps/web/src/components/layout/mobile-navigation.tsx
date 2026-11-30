"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Brand } from "@/components/brand/brand";
import { Icon } from "@/components/ui/icon";
import { navigationItems } from "@/lib/navigation";

const primaryMobileItems = navigationItems.filter((item) =>
  ["inicio", "agenda", "personas", "tesoreria"].includes(item.id),
);

export function MobileHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  return (
    <>
      <header className="mobile-header">
        <Brand compact />
        <div className="mobile-header-actions">
          <button className="icon-button" type="button" aria-label="Notificaciones de demostración">
            <Icon name="bell" />
            <span className="notification-dot" />
          </button>
          <button
            className="icon-button"
            type="button"
            aria-controls="mobile-menu"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </div>
      </header>

      <div
        className={`mobile-menu-backdrop${menuOpen ? " mobile-menu-backdrop--open" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />
      <aside
        className={`mobile-menu${menuOpen ? " mobile-menu--open" : ""}`}
        id="mobile-menu"
        aria-label="Menú principal"
        aria-hidden={!menuOpen}
      >
        <div className="mobile-menu-heading">
          <div className="colla-switcher colla-switcher--mobile">
            <span className="colla-avatar">CB</span>
            <span className="colla-switcher-copy">
              <strong>Colla Blaugrana</strong>
              <span>Espacio de trabajo</span>
            </span>
          </div>
          <button className="icon-button" type="button" onClick={() => setMenuOpen(false)} aria-label="Cerrar menú">
            <Icon name="close" />
          </button>
        </div>
        <nav aria-label="Todas las secciones">
          {navigationItems.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                className={`nav-link${active ? " nav-link--active" : ""}`}
                href={item.href}
                key={item.id}
                onClick={() => setMenuOpen(false)}
                tabIndex={menuOpen ? 0 : -1}
                aria-current={active ? "page" : undefined}
              >
                <Icon name={item.icon} />
                <span>{item.label}</span>
                <Icon className="nav-chevron" name="chevron-right" size={16} />
              </Link>
            );
          })}
        </nav>
        <div className="mobile-profile">
          <span className="avatar">LS</span>
          <span>
            <strong>Laura Soler</strong>
            <small>Administradora · Demostración</small>
          </span>
        </div>
      </aside>
    </>
  );
}

export function MobileBottomNavigation() {
  const pathname = usePathname();

  return (
    <nav className="mobile-bottom-nav" aria-label="Navegación móvil principal">
      {primaryMobileItems.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <Link
            className={`bottom-nav-link${active ? " bottom-nav-link--active" : ""}`}
            href={item.href}
            key={item.id}
            aria-current={active ? "page" : undefined}
          >
            <span className="bottom-nav-icon">
              <Icon name={item.icon} size={21} />
            </span>
            <span>{item.label}</span>
          </Link>
        );
      })}
      <Link
        className="bottom-nav-link"
        href="/configuracion"
        aria-label="Abrir ajustes"
      >
        <span className="bottom-nav-icon">
          <Icon name="settings" size={21} />
        </span>
        <span>Ajustes</span>
      </Link>
    </nav>
  );
}
