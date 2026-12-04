"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Brand } from "@/components/brand/brand";
import { Icon } from "@/components/ui/icon";
import { navigationGroups, navigationItems } from "@/lib/navigation";
import { useDialog } from "@/lib/use-dialog";
import type { IconName } from "@/types/domain";

const primaryMobileItems = navigationItems.filter((item) => ["inicio", "agenda"].includes(item.id));
const alertsItem = navigationItems.find((item) => item.id === "noticias")!;
const moreItemIds = [
  "personas",
  "tesoreria",
  "actividades",
  "noticias",
  "pinyas",
  "informes",
  "configuracion",
];

function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function MobileHeader() {
  const pathname = usePathname();

  return (
    <header className="mobile-header">
      <Brand compact />
      <div className="mobile-header-actions">
        <Link
          className="icon-button"
          href={alertsItem.href}
          aria-label="Abrir avisos"
          aria-current={isActivePath(pathname, alertsItem.href) ? "page" : undefined}
        >
          <Icon name="bell" />
          <span className="notification-dot" />
        </Link>
      </div>
    </header>
  );
}

export function MobileBottomNavigation() {
  const pathname = usePathname();
  const [dialog, setDialog] = useState<"action" | "more" | null>(null);
  const moreActive =
    !pathname.startsWith("/noticias") &&
    moreItemIds.some((id) =>
      pathname.startsWith(navigationItems.find((item) => item.id === id)?.href ?? "___"),
    );

  return (
    <>
      <nav className="mobile-bottom-nav" aria-label="Navegación móvil principal">
        <MobileNavLink item={primaryMobileItems[0]} pathname={pathname} />
        <MobileNavLink item={primaryMobileItems[1]} pathname={pathname} />
        <button
          className={`bottom-nav-link${dialog === "action" ? " bottom-nav-link--active" : ""}`}
          type="button"
          aria-controls="mobile-action-panel"
          aria-expanded={dialog === "action"}
          aria-haspopup="dialog"
          aria-label="Abrir acciones rápidas"
          onClick={() => setDialog("action")}
        >
          <span className="bottom-nav-icon"><Icon name="plus" size={21} /></span>
          <span>Acción</span>
        </button>
        <MobileNavLink item={alertsItem} pathname={pathname} label="Avisos" />
        <button
          className={`bottom-nav-link${dialog === "more" || moreActive ? " bottom-nav-link--active" : ""}`}
          type="button"
          aria-controls="mobile-more-panel"
          aria-expanded={dialog === "more"}
          aria-haspopup="dialog"
          aria-current={moreActive ? "page" : undefined}
          aria-label="Abrir más secciones"
          onClick={() => setDialog("more")}
        >
          <span className="bottom-nav-icon"><Icon name="more" size={21} /></span>
          <span>Más</span>
        </button>
      </nav>
      {dialog === "action" && <ActionPanel pathname={pathname} onClose={() => setDialog(null)} />}
      {dialog === "more" && <MorePanel pathname={pathname} onClose={() => setDialog(null)} />}
    </>
  );
}

function MobileNavLink({
  item,
  pathname,
  label = item.label,
}: {
  item: (typeof navigationItems)[number];
  pathname: string;
  label?: string;
}) {
  const active = isActivePath(pathname, item.href);
  return (
    <Link
      className={`bottom-nav-link${active ? " bottom-nav-link--active" : ""}`}
      href={item.href}
      aria-current={active ? "page" : undefined}
      aria-label={`Ir a ${label}`}
    >
      <span className="bottom-nav-icon"><Icon name={item.icon} size={21} /></span>
      <span>{label}</span>
    </Link>
  );
}

interface ActionChoice {
  title: string;
  description: string;
  href: string;
  icon: IconName;
}

function getActionChoices(pathname: string): ActionChoice[] {
  const event: ActionChoice = {
    title: "Responder al próximo evento",
    description: "Abre la agenda; la respuesta es solo de demostración.",
    href: "/agenda",
    icon: "calendar",
  };
  const expense: ActionChoice = {
    title: "Capturar un gasto demo",
    description: "Abre Tesorería para usar el formulario de demostración.",
    href: "/tesoreria",
    icon: "wallet",
  };
  const activity: ActionChoice = {
    title: "Ver actividades",
    description: "Consulta e inscríbete en una actividad de demo.",
    href: "/actividades",
    icon: "activity",
  };
  const news: ActionChoice = {
    title: "Revisar noticias y avisos",
    description: "Consulta los comunicados disponibles en la demo.",
    href: "/noticias",
    icon: "news",
  };

  if (pathname.startsWith("/tesoreria")) return [expense, event, news];
  if (pathname.startsWith("/agenda")) return [event, activity, expense];
  if (pathname.startsWith("/actividades") || pathname.startsWith("/noticias")) return [activity, event, expense];
  return [event, expense, activity];
}

function ActionPanel({ pathname, onClose }: { pathname: string; onClose: () => void }) {
  const dialogRef = useDialog<HTMLElement>(onClose);
  const choices = getActionChoices(pathname).slice(0, 3);

  return (
    <div className="mobile-menu-backdrop mobile-menu-backdrop--open" onMouseDown={onClose}>
      <section
        ref={dialogRef}
        className="mobile-action-panel"
        id="mobile-action-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-action-title"
        onMouseDown={(event) => event.stopPropagation()}
        tabIndex={-1}
      >
        <div className="mobile-menu-heading">
          <div><p className="nav-label">Acción contextual</p><h2 id="mobile-action-title">¿Qué quieres hacer?</h2></div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Cerrar acciones">
            <Icon name="close" />
          </button>
        </div>
        <div className="mobile-action-choices">
          {choices.map((choice) => (
            <Link className="mobile-action-choice" href={choice.href} key={choice.title} onClick={onClose}>
              <span className="module-icon"><Icon name={choice.icon} size={20} /></span>
              <span><strong>{choice.title}</strong><small>{choice.description}</small></span>
              <Icon name="chevron-right" size={16} />
            </Link>
          ))}
        </div>
        <p className="settings-local-note">Acciones disponibles en esta versión visual de demostración.</p>
      </section>
    </div>
  );
}

function MorePanel({ pathname, onClose }: { pathname: string; onClose: () => void }) {
  const dialogRef = useDialog<HTMLElement>(onClose);

  return (
    <div className="mobile-menu-backdrop mobile-menu-backdrop--open" onMouseDown={onClose}>
      <aside
        ref={dialogRef}
        className="mobile-menu mobile-menu--open"
        id="mobile-more-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Más secciones"
        onMouseDown={(event) => event.stopPropagation()}
        tabIndex={-1}
      >
        <div className="mobile-menu-heading">
          <div className="colla-switcher colla-switcher--mobile">
            <span className="colla-avatar">CB</span>
            <span className="colla-switcher-copy"><strong>Colla Blaugrana</strong><span>Espacio de trabajo</span></span>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Cerrar más secciones">
            <Icon name="close" />
          </button>
        </div>
        <nav aria-label="Todas las secciones">
          {navigationGroups.map((group) => {
            const items = group.items.filter((item) => moreItemIds.includes(item.id));
            if (!items.length) return null;
            return (
              <section className="mobile-nav-group" key={group.id} aria-labelledby={`mobile-nav-${group.id}`}>
              <p className="nav-label" id={`mobile-nav-${group.id}`}>{group.label}</p>
              {items.map((item) => {
                const active = isActivePath(pathname, item.href);
                return (
                  <Link
                    className={`nav-link${active ? " nav-link--active" : ""}`}
                    href={item.href}
                    key={item.id}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                  >
                    <Icon name={item.icon} />
                    <span>{item.label}</span>
                    <Icon className="nav-chevron" name="chevron-right" size={16} />
                  </Link>
                );
              })}
              </section>
            );
          })}
        </nav>
        <div className="mobile-profile">
          <span className="avatar">LS</span>
          <span><strong>Laura Soler</strong><small>Administradora · Demostración</small></span>
        </div>
      </aside>
    </div>
  );
}
