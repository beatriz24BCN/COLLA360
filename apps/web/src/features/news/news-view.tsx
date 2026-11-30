"use client";

import { useState } from "react";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Icon } from "@/components/ui/icon";
import { PageHeading } from "@/components/ui/page-heading";
import type { NewsPost } from "@/types/domain";

export function NewsView({ posts }: { posts: NewsPost[] }) {
  const [readIds, setReadIds] = useState<string[]>([]);
  const [notifications, setNotifications] = useState(true);
  return (
    <div className="page-content news-page">
      <PageHeading eyebrow="Comunidad" title="Noticias y comunicados" description="Novedades importantes, cambios de última hora y conversación de la colla." action={<DemoBadge />} />
      <section className="news-feature">
        <div className="news-feature-content"><span className="news-category">{posts[0].category}</span><p className="news-feature-label">Importante · Publicado hoy</p><h2>{posts[0].title}</h2><p>{posts[0].excerpt}</p><div className="news-author"><span className="avatar">JT</span><span><strong>{posts[0].author}</strong><small>{posts[0].publishedAt}</small></span></div></div>
        <div className="news-visual" aria-hidden="true"><span className="news-ring" /><span className="news-tower"><i /><i /><i /></span><strong>06<small>DIC</small></strong></div>
      </section>
      <div className="news-grid-layout">
        <section className="news-feed"><div className="section-title"><p className="panel-eyebrow">Publicaciones</p><h2>Últimas novedades</h2></div>{posts.slice(1).map((post) => <article className={`news-card${readIds.includes(post.id) ? " is-read" : ""}`} key={post.id}><div className="news-card-icon"><Icon name={post.category === "Aviso" ? "bell" : "news"} size={20} /></div><div><span className="news-category">{post.category}</span><h3>{post.title}</h3><p>{post.excerpt}</p><div className="news-card-footer"><span>{post.author} · {post.publishedAt}</span><button type="button" onClick={() => setReadIds((ids) => ids.includes(post.id) ? ids : [...ids, post.id])}>{readIds.includes(post.id) ? "Leído" : "Marcar como leído"}<Icon name="check" size={14} /></button></div></div></article>)}</section>
        <aside className="notification-settings panel"><span className="module-icon"><Icon name="bell" size={22} /></span><h2>Preferencias de notificación</h2><p>Controla cómo quieres recibir los avisos importantes de la colla.</p><label className="toggle-row"><span><strong>Comunicados importantes</strong><small>Cambios de horario y cancelaciones</small></span><input type="checkbox" checked={notifications} onChange={(event) => setNotifications(event.target.checked)} /><i aria-hidden="true" /></label><label className="toggle-row"><span><strong>Resumen semanal</strong><small>Agenda y avisos pendientes</small></span><input type="checkbox" defaultChecked /><i aria-hidden="true" /></label><label className="toggle-row"><span><strong>Cuotas y tesorería</strong><small>Solo información personal</small></span><input type="checkbox" defaultChecked /><i aria-hidden="true" /></label><p className="settings-local-note">Preferencias de demostración, no guardadas.</p></aside>
      </div>
    </div>
  );
}
