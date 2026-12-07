import { useI18n } from "@/lib/i18n";

export function DemoBadge({ compact = false }: { compact?: boolean }) {
  const { t } = useI18n();
  return (
    <span className={`demo-badge${compact ? " demo-badge--compact" : ""}`}>
      <span aria-hidden="true" />
      {compact ? t("demoShort") : t("demo")}
    </span>
  );
}
