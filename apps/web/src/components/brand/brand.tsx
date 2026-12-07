import Link from "next/link";
import { useI18n } from "@/lib/i18n";

interface BrandProps {
  compact?: boolean;
}

export function Brand({ compact = false }: BrandProps) {
  const { t } = useI18n();
  return (
    <Link className="brand" href="/" aria-label={t("brandHome")}>
      <span className="brand-mark" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </span>
      <span className={compact ? "brand-word brand-word--compact" : "brand-word"}>
        COLLA<span>360</span>
      </span>
    </Link>
  );
}
