import { z } from "zod";

const PostAppDeployment = z.object({
  input: z.array(z.record(z.string().or(z.number()).optional())),
  model_id: z.string(),
  limit: z.number(),
});

/**
 * Request to a deployed app: the API key, the deployment ID and the rows to
 * predict.
 */
export const AppAPICallSchema = z.object({
  api_key: z.string(),
  deployment_id: z.string(),
  body: PostAppDeployment,
});
