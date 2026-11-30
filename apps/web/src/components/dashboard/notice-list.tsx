import type { DashboardNotice } from "@/types/domain";

export function NoticeList({ notices }: { notices: DashboardNotice[] }) {
  return (
    <ul className="notice-list">
      {notices.map((notice) => (
        <li key={notice.id}>
          <span className={`notice-indicator notice-indicator--${notice.tone}`} aria-hidden="true" />
          <span>
            <strong>{notice.title}</strong>
            <p>{notice.description}</p>
            <small>{notice.dateLabel}</small>
          </span>
        </li>
      ))}
    </ul>
  );
}
