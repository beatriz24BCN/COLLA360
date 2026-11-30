import Link from "next/link";

interface BrandProps {
  compact?: boolean;
}

export function Brand({ compact = false }: BrandProps) {
  return (
    <Link className="brand" href="/" aria-label="COLLA360, ir al inicio">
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
