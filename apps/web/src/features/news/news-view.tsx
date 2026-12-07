"use client";

import Link from "next/link";
import { useState } from "react";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Icon } from "@/components/ui/icon";
import { PageHeading } from "@/components/ui/page-heading";
import { useDialog } from "@/lib/use-dialog";
import type { NewsPost } from "@/types/domain";
import { useI18n } from "@/lib/i18n";

type PostState = "pending" | "read" | "confirmed";

const requirementLabel: Record<NonNullable<NewsPost["requirement"]>, string> = {
  information: "Informativo",
  read: "Requiere lectura",
  response: "Requiere respuesta",
  action: "Requiere una acción",
};

export function NewsView({
  posts,
  initialNoticeId,
}: {
  posts: NewsPost[];
  initialNoticeId?: string;
}) {
  const { locale, t, content } = useI18n();
  const initialNotice = posts.find((post) => post.id === initialNoticeId);
  const [postStates, setPostStates] = useState<Record<string, PostState>>({});
  const [selectedPost, setSelectedPost] = useState<NewsPost | null>(initialNotice ?? null);
  const [notifications, setNotifications] = useState(true);
  const pendingCount = posts.filter((post) => !postStates[post.id] || postStates[post.id] === "pending").length;

  function setPostState(id: string, state: PostState) {
    setPostStates((current) => ({
      ...current,
      [id]: current[id] === "confirmed" && state === "read" ? current[id] : state,
    }));
  }

  function openPost(post: NewsPost) {
    setSelectedPost(post);
  }

  return (
    <div className="page-content news-page">
      <PageHeading
        eyebrow="Comunidad"
        title={t("noticesTitle")}
        description={t("noticesDescription")}
        action={<DemoBadge />}
      />

      <section className="news-summary" aria-label={locale === "ca" ? "Resum d’avisos" : "Resumen de avisos"}>
        <div><span className="module-icon"><Icon name="bell" size={20} /></span><span><strong>{pendingCount} {locale === "ca" ? "avisos pendents" : "avisos pendientes"}</strong><small>{locale === "ca" ? "Estats de lectura locals a aquesta demo." : "Estados de lectura locales a esta demo."}</small></span></div>
        <p>{locale === "ca" ? "Obre un avís per veure’n el contingut. Confirmar només s’utilitza quan l’avís ho necessita." : "Abre un aviso para ver su contenido. Confirmar solo se usa cuando el aviso lo necesita."}</p>
      </section>

      <div className="news-mvp-layout">
        <section className="news-stream" aria-labelledby="news-stream-title">
          <div className="section-title">
            <p className="panel-eyebrow">{t("forYou")}</p>
            <h2 id="news-stream-title">{t("noticesRecent")}</h2>
          </div>
          <div className="news-action-list">
            {posts.map((post) => {
              const state = postStates[post.id] ?? "pending";
              const requirement = post.requirement ?? "information";
              return (
                <article className={`notice-action-card notice-action-card--${requirement}`} key={post.id}>
                  <div className="notice-action-top">
                    <span className="event-kind">{locale === "ca" ? {
                      information: "Informatiu",
                      read: "Requereix lectura",
                      response: "Requereix resposta",
                      action: "Requereix una acció",
                    }[requirement] : requirementLabel[requirement]}</span>
                    <time>{post.publishedAt}</time>
                  </div>
                  <h3>{content(post.title)}</h3>
                  <p>{content(post.excerpt)}</p>
                  <div className="notice-action-footer">
                    <span><small>{post.author}</small><strong>{state === "confirmed" ? t("confirmedLocal") : state === "read" ? t("readLocal") : t("pending")}</strong></span>
                    <button className="button button--secondary" type="button" onClick={() => openPost(post)}>
                      {t("openNotice")}
                      <Icon name="chevron-right" size={15} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <aside className="panel notification-settings notification-settings--compact">
          <span className="module-icon"><Icon name="settings" size={20} /></span>
          <h2>{locale === "ca" ? "Preferències d’avisos" : "Preferencias de avisos"}</h2>
          <p>{locale === "ca" ? "Preferències personals; en aquesta demo no s’envien ni es desen." : "Preferencias personales; en esta demo no se envían ni se guardan."}</p>
          <label className="toggle-row">
            <span><strong>{locale === "ca" ? "Comunicats importants" : "Comunicados importantes"}</strong><small>{locale === "ca" ? "Canvis d’hora i cancel·lacions" : "Cambios de hora y cancelaciones"}</small></span>
            <input type="checkbox" checked={notifications} onChange={(event) => setNotifications(event.target.checked)} />
            <i aria-hidden="true" />
          </label>
          <label className="toggle-row">
            <span><strong>{locale === "ca" ? "Resum setmanal" : "Resumen semanal"}</strong><small>{locale === "ca" ? "Agenda i pendents" : "Agenda y pendientes"}</small></span>
            <input type="checkbox" defaultChecked />
            <i aria-hidden="true" />
          </label>
          <p className="settings-local-note">{locale === "ca" ? "Els canals externs segueixen pendents de decisió." : "Los canales externos siguen pendientes de decisión."}</p>
        </aside>
      </div>

      {selectedPost && (
        <NoticeDetail
          post={selectedPost}
          state={postStates[selectedPost.id] ?? "pending"}
          onRead={() => setPostState(selectedPost.id, "read")}
          onConfirm={() => setPostState(selectedPost.id, "confirmed")}
          onClose={() => setSelectedPost(null)}
        />
      )}
    </div>
  );
}

function NoticeDetail({
  post,
  state,
  onRead,
  onConfirm,
  onClose,
}: {
  post: NewsPost;
  state: PostState;
  onRead: () => void;
  onConfirm: () => void;
  onClose: () => void;
}) {
  const { locale, t, content } = useI18n();
  const dialogRef = useDialog<HTMLElement>(onClose);
  const requiresConfirmation = post.requirement === "read" || post.requirement === "response";

  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={onClose}>
      <section ref={dialogRef} className="drawer notice-detail" role="dialog" aria-modal="true" aria-labelledby="notice-detail-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="drawer-header">
          <div><span className="eyebrow">{locale === "ca" ? {information: "Informatiu", read: "Requereix lectura", response: "Requereix resposta", action: "Requereix una acció"}[post.requirement ?? "information"] : requirementLabel[post.requirement ?? "information"]}</span><h2 id="notice-detail-title">{content(post.title)}</h2></div>
          <button className="icon-button" type="button" onClick={onClose} aria-label={locale === "ca" ? "Tancar avís" : "Cerrar aviso"}><Icon name="close" /></button>
        </div>
        <div className="notice-detail-meta"><span>{content(post.category)}</span><span>{post.author} · {post.publishedAt}</span></div>
        <div className="notice-detail-copy">
          <p>{content(post.detail ?? post.excerpt)}</p>
        </div>
        <div className="notice-detail-state">
          <Icon name="check" size={18} />
          <span><strong>{state === "confirmed" ? t("confirmedLocal") : state === "read" ? t("readLocal") : t("noticeOpened")}</strong><small>{locale === "ca" ? "Obrir, llegir i confirmar són accions diferents en aquesta demo." : "Abrir, leer y confirmar son acciones distintas en esta demo."}</small></span>
        </div>
        <div className="notice-detail-actions">
          {post.relatedHref && <Link className="button button--primary" href={post.relatedHref} onClick={onClose}>{content(post.actionLabel) || t("continue")}<Icon name="chevron-right" size={16} /></Link>}
          {state === "pending" && <button className="button button--secondary" type="button" onClick={onRead}>{t("markRead")}</button>}
          {requiresConfirmation && state !== "confirmed" && <button className="button button--secondary" type="button" onClick={onConfirm}>{t("confirmReceipt")}</button>}
          <button className="button button--secondary" type="button" onClick={onClose}>{t("close")}</button>
        </div>
      </section>
    </div>
  );
}
