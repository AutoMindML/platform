import { GeneralStatus } from "./shared";
import { ViewDataFusionSchema } from "../schemas/automl";

import { z } from "zod";

/** Data fusion as the AutoMind API returns it. */
export type ViewDataFusion = z.infer<typeof ViewDataFusionSchema>;

/**
 * Progress of the metadata prompt and of the LLM recommendations of a dataset,
 * with the target column.
 */
export type MetadataStatus = {
  metadata_status: GeneralStatus;
  applier_status: GeneralStatus;
  target_column: string;
};
