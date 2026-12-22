import { useTranslation } from "./client";

import { useParams } from "next/navigation";

/**
 * Returns the translation function of a namespace, for the language of the
 * current path.
 */
export const useLngNs = (ns: string) => {
  const p = useParams();
  const { t } = useTranslation(p.lng as string, ns);

  return t;
};
