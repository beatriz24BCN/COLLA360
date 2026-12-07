"use client";

import { useI18n } from "@/lib/i18n";

export function LocalizedRootText() {
  const { t } = useI18n();
  return t("skip");
}
