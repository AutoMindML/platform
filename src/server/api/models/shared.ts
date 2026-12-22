import { z } from "zod";

/** Schema of {@link GeneralStatus}. */
export const GeneralStatusSchema = z.enum([
  "unavailable",
  "generating",
  "complete",
  "training",
]);

/** Progress of a background task or a model. */
export type GeneralStatus = z.infer<typeof GeneralStatusSchema>;
