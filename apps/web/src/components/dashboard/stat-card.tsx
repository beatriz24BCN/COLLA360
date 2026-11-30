import type { IconName } from "@/types/domain";
import { Icon } from "@/components/ui/icon";

interface StatCardProps {
  icon: IconName;
  label: string;
  value: string;
  detail: string;
  tone?: "blue" | "green" | "amber" | "coral";
}

export function StatCard({ icon, label, value, detail, tone = "blue" }: StatCardProps) {
  return (
    <article className="stat-card">
      <div className={`stat-icon stat-icon--${tone}`}>
        <Icon name={icon} size={20} />
      </div>
      <div className="stat-card-copy">
        <p>{label}</p>
        <strong>{value}</strong>
        <span>{detail}</span>
      </div>
    </article>
  );
}
