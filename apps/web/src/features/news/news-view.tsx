"use client";

import { useState } from "react";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Icon } from "@/components/ui/icon";
import { PageHeading } from "@/components/ui/page-heading";
import type { NewsPost } from "@/types/domain";

export function NewsView({ posts }: { posts: NewsPost[] }) {
  const [postStates, setPostStates] = useState<Record<string, "pending" | "read" | "confirmed">>({});
  const [notifications, setNotifications] = useState(true);
  const featuredPost = posts[0];
  const pendingCount = posts.filter((post) => !postStates[post.id] || postStates[post.id] === "pending").length;

  function setPostState(id: string, state: "pending" | "read" | "confirmed") {
    setPostStates((current) => {
      if (current[id] === "confirmed" && state === "read") return current;
      return { ...current, [id]: state };
    });
  }

  const stateLabel = (id: string) => {
    const state = postStates[id] ?? "pending";
    return state === "confirmed" ? "Recepción confirmada localmente" : state === "read" ? "Leído localmente" : "Pendiente de lectura";
  };

  return (
    <div className="page-content news-page">
      <PageHeading eyebrow="Comunidad" title="Noticias y comunicados" description="Distingue publicaciones pendientes, leídas y confirmadas. Los estados solo cambian en esta sesión." action={<DemoBadge />} />
      <section className="panel" aria-label="Resumen de lectura">
        <p className="settings-local-note"><strong>{pendingCount} pendientes</strong> · {posts.length} comunicados de demostración. Leer y confirmar son acciones locales separadas.</p>
      </section>
      {featuredPost && <section className="news-feature">
        <div className="news-feature-content"><span className="news-category">{featuredPost.category}</span><p className="news-feature-label">Importante · Publicado en datos demo</p><h2>{featuredPost.title}</h2><p>{featuredPost.excerpt}</p><div className="news-author"><span className="avatar">{featuredPost.author.split(" ").map((part) => part[0]).join("").slice(0, 2)}</span><span><strong>{featuredPost.author}</strong><small>{featuredPost.publishedAt} · {stateLabel(featuredPost.id)}</small></span></div><div className="heading-actions"><button className="button button--secondary" type="button" onClick={() => setPostState(featuredPost.id, "read")} disabled={postStates[featuredPost.id] === "confirmed"}>Marcar leído</button><button className="button button--primary" type="button" onClick={() => setPostState(featuredPost.id, "confirmed")} disabled={postStates[featuredPost.id] === "confirmed"}>Confirmar recepción demo</button></div></div>
        <div className="news-visual" aria-hidden="true"><span className="news-ring" /><span className="news-tower"><i /><i /><i /></span><strong>06<small>DIC</small></strong></div>
      </section>}
      <div className="news-grid-layout">
        <section className="news-feed"><div className="section-title"><p className="panel-eyebrow">Publicaciones</p><h2>Últimas novedades</h2></div>{posts.slice(1).map((post) => {
          const state = postStates[post.id] ?? "pending";
          return <article className={`news-card${state === "read" ? " is-read" : ""}`} key={post.id}><div className="news-card-icon"><Icon name={post.category === "Aviso" ? "bell" : "news"} size={20} /></div><div><span className="news-category">{post.category}</span><h3>{post.title}</h3><p>{post.excerpt}</p><div className="news-card-footer"><span>{post.author} · {post.publishedAt}<br />{stateLabel(post.id)}</span><button type="button" onClick={() => setPostState(post.id, "read")} disabled={state !== "pending"}>{state === "read" ? "Leído" : state === "confirmed" ? "Confirmado" : "Marcar como leído"}<Icon name="check" size={14} /></button>{state !== "confirmed" && <button type="button" onClick={() => setPostState(post.id, "confirmed")}>Confirmar recepción local</button>}</div></div></article>;
        })}</section>
        <aside className="notification-settings panel"><span className="module-icon"><Icon name="bell" size={22} /></span><h2>Preferencias de notificación</h2><p>Controla cómo quieres recibir los avisos importantes de la colla.</p><label className="toggle-row"><span><strong>Comunicados importantes</strong><small>Cambios de horario y cancelaciones</small></span><input type="checkbox" checked={notifications} onChange={(event) => setNotifications(event.target.checked)} /><i aria-hidden="true" /></label><label className="toggle-row"><span><strong>Resumen semanal</strong><small>Agenda y avisos pendientes</small></span><input type="checkbox" defaultChecked /><i aria-hidden="true" /></label><label className="toggle-row"><span><strong>Cuotas y tesorería</strong><small>Solo información personal</small></span><input type="checkbox" defaultChecked /><i aria-hidden="true" /></label><p className="settings-local-note">Preferencias de demostración, no guardadas.</p></aside>
      </div>
    </div>
  );
}
