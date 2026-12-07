"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Brand } from "@/components/brand/brand";
import { Icon } from "@/components/ui/icon";
import { navigationGroups, navigationItems } from "@/lib/navigation";
import { useDialog } from "@/lib/use-dialog";
import { useI18n } from "@/lib/i18n";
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
  const { t } = useI18n();

  return (
    <header className="mobile-header">
      <Brand compact />
      <div className="mobile-header-actions">
        <Link
          className="icon-button"
          href={alertsItem.href}
          aria-label={t("openNotices")}
          aria-current={isActivePath(pathname, alertsItem.href) ? "page" : undefined}
        >
          <Icon name="bell" />
          <span className="sr-only">{t("notices")} {t("demo")}</span>
        </Link>
      </div>
    </header>
  );
}

export function MobileBottomNavigation() {
  const pathname = usePathname();
  const { t } = useI18n();
  const [dialog, setDialog] = useState<"action" | "more" | null>(null);
  const moreActive =
    !pathname.startsWith("/noticias") &&
    moreItemIds.some((id) =>
      pathname.startsWith(navigationItems.find((item) => item.id === id)?.href ?? "___"),
    );

  return (
    <>
      <nav className="mobile-bottom-nav" aria-label={t("mobileNavigation")}>
        <MobileNavLink item={primaryMobileItems[0]} pathname={pathname} />
        <MobileNavLink item={primaryMobileItems[1]} pathname={pathname} />
        <button
          className={`bottom-nav-link${dialog === "action" ? " bottom-nav-link--active" : ""}`}
          type="button"
          aria-controls="mobile-action-panel"
          aria-expanded={dialog === "action"}
          aria-haspopup="dialog"
          aria-label={t("quickActions")}
          onClick={() => setDialog("action")}
        >
          <span className="bottom-nav-icon"><Icon name="plus" size={21} /></span>
          <span>{t("action")}</span>
        </button>
        <MobileNavLink item={alertsItem} pathname={pathname} />
        <button
          className={`bottom-nav-link${dialog === "more" || moreActive ? " bottom-nav-link--active" : ""}`}
          type="button"
          aria-controls="mobile-more-panel"
          aria-expanded={dialog === "more"}
          aria-haspopup="dialog"
          aria-current={moreActive ? "page" : undefined}
          aria-label={t("openMore")}
          onClick={() => setDialog("more")}
        >
          <span className="bottom-nav-icon"><Icon name="more" size={21} /></span>
          <span>{t("more")}</span>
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
}: {
  item: (typeof navigationItems)[number];
  pathname: string;
}) {
  const { t } = useI18n();
  const active = isActivePath(pathname, item.href);
  const localizedLabel =
    item.id === "inicio" ? t("home") : item.id === "agenda" ? t("agenda") : t("notices");
  return (
    <Link
      className={`bottom-nav-link${active ? " bottom-nav-link--active" : ""}`}
      href={item.href}
      aria-current={active ? "page" : undefined}
      aria-label={`${t("continue")} ${localizedLabel}`}
    >
      <span className="bottom-nav-icon"><Icon name={item.icon} size={21} /></span>
      <span>{localizedLabel}</span>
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
    href: "/agenda?evento=event-3",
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
  const { locale, t } = useI18n();
  const dialogRef = useDialog<HTMLElement>(onClose);
  const choices = getActionChoices(pathname).slice(0, 3);
  const translatedChoices = choices.map((choice) => ({
    ...choice,
    title:
      choice.icon === "calendar"
        ? locale === "ca" ? "Respondre al proper esdeveniment" : choice.title
        : choice.icon === "wallet"
          ? locale === "ca" ? "Capturar una despesa demo" : choice.title
          : choice.icon === "activity"
            ? locale === "ca" ? "Veure activitats" : choice.title
            : locale === "ca" ? "Revisar notícies i avisos" : choice.title,
    description:
      choice.icon === "calendar"
        ? locale === "ca" ? "Obre l’agenda; la resposta és només de demostració." : choice.description
        : choice.icon === "wallet"
          ? locale === "ca" ? "Obre Tresoreria per utilitzar el formulari de demostració." : choice.description
          : choice.icon === "activity"
            ? locale === "ca" ? "Consulta i inscripció en una activitat de demo." : choice.description
            : locale === "ca" ? "Consulta els comunicats disponibles a la demo." : choice.description,
  }));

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
          <div><p className="nav-label">{t("contextualAction")}</p><h2 id="mobile-action-title">{t("whatToDo")}</h2></div>
          <button className="icon-button" type="button" onClick={onClose} aria-label={t("closeActions")}>
            <Icon name="close" />
          </button>
        </div>
        <div className="mobile-action-choices">
          {translatedChoices.map((choice) => (
            <Link className="mobile-action-choice" href={choice.href} key={choice.title} onClick={onClose}>
              <span className="module-icon"><Icon name={choice.icon} size={20} /></span>
              <span><strong>{choice.title}</strong><small>{choice.description}</small></span>
              <Icon name="chevron-right" size={16} />
            </Link>
          ))}
        </div>
        <p className="settings-local-note">{t("availableDemoActions")}</p>
      </section>
    </div>
  );
}

function MorePanel({ pathname, onClose }: { pathname: string; onClose: () => void }) {
  const { locale, t } = useI18n();
  const dialogRef = useDialog<HTMLElement>(onClose);
  const groupLabels: Record<string, string> = {
    participar: t("participate"),
    organizar: t("organize"),
    gestionar: t("manage"),
    analizar: t("analyze"),
    administrar: t("administer"),
  };
  const itemLabels: Record<string, string> = {
    personas: t("people"),
    tesoreria: t("treasury"),
    actividades: t("activities"),
    noticias: t("news"),
    pinyas: t("pinyas"),
    informes: t("reports"),
    configuracion: t("settings"),
  };

  return (
    <div className="mobile-menu-backdrop mobile-menu-backdrop--open" onMouseDown={onClose}>
      <aside
        ref={dialogRef}
        className="mobile-menu mobile-menu--open"
        id="mobile-more-panel"
        role="dialog"
        aria-modal="true"
        aria-label={t("more")}
        onMouseDown={(event) => event.stopPropagation()}
        tabIndex={-1}
      >
        <div className="mobile-menu-heading">
          <div className="colla-switcher colla-switcher--mobile">
            <span className="colla-avatar">CB</span>
            <span className="colla-switcher-copy"><strong>Colla Blaugrana</strong><span>{t("demoWorkspace")}</span></span>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label={t("closeMore")}>
            <Icon name="close" />
          </button>
        </div>
        <nav aria-label={t("allSections")}>
          {navigationGroups.map((group) => {
            const items = group.items.filter((item) => moreItemIds.includes(item.id));
            if (!items.length) return null;
            return (
              <section className="mobile-nav-group" key={group.id} aria-labelledby={`mobile-nav-${group.id}`}>
              <p className="nav-label" id={`mobile-nav-${group.id}`}>{groupLabels[group.id]}</p>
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
                    <span>{itemLabels[item.id]}</span>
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
          <span><strong>Laura Soler</strong><small>{locale === "ca" ? "Administradora · Demostració" : "Administradora · Demostración"}</small></span>
        </div>
      </aside>
    </div>
  );
}
