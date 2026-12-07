"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Brand } from "@/components/brand/brand";
import { Icon } from "@/components/ui/icon";
import { navigationGroups } from "@/lib/navigation";
import { useI18n } from "@/lib/i18n";

export function Sidebar() {
  const pathname = usePathname();
  const { t } = useI18n();
  const labels = {
    inicio: t("home"),
    noticias: t("notices"),
    agenda: t("agenda"),
    personas: t("people"),
    tesoreria: t("treasury"),
    actividades: t("activities"),
    pinyas: t("pinyas"),
    informes: t("reports"),
    configuracion: t("settings"),
  };
  const groupLabels = {
    participar: t("participate"),
    organizar: t("organize"),
    gestionar: t("manage"),
    analizar: t("analyze"),
    administrar: t("administer"),
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <Brand />
        <div className="colla-switcher" role="group" aria-label={t("activeColla")}>
          <span className="colla-avatar">CB</span>
          <span className="colla-switcher-copy">
            <strong>Colla Blaugrana</strong>
            <span>{t("demoWorkspace")}</span>
          </span>
        </div>
      </div>

      <nav className="sidebar-nav" aria-label={t("mainNavigation")}>
        {navigationGroups.map((group) => (
          <section className="nav-group" key={group.id} aria-labelledby={`nav-group-${group.id}`}>
            <p className="nav-label" id={`nav-group-${group.id}`}>{groupLabels[group.id as keyof typeof groupLabels]}</p>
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
                  <span>{labels[item.id as keyof typeof labels]}</span>
                  {item.id === "tesoreria" && <span className="nav-count" aria-label="1 gasto pendiente en la demo">1</span>}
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
            <strong>{t("growing")}</strong>
            <p>{t("visualDemo")}</p>
          </div>
        </div>
        <Link className="profile-button" href="/configuracion" aria-label={t("openPreferences")}>
          <span className="avatar">LS</span>
          <span className="profile-copy">
            <strong>Laura Soler</strong>
            <span>Administradora · Demo</span>
          </span>
          <Icon name="chevron-right" size={16} />
        </Link>
      </div>
    </aside>
  );
}
