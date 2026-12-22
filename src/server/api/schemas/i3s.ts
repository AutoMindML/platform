import { z } from "zod";

/** New name and description of an I3S class, with its ID. */
export const UpdateClassInputSchema = z.object({
  cid: z.number(),
  name: z.string(),
  des: z.string(),
});

/** New name and description of an I3S object, with its ID. */
export const UpdateObjectInputSchema = z.object({
  oid: z.number(),
  name: z.string(),
  des: z.string(),
});

/** Name and description of a new item. */
export const AddObjectBasicSchema = z.object({
  name: z.string(),
  des: z.string(),
});

/** Result of a change: a state and a message. The state is 0 on success. */
export interface MutationResponseResultOnlyMessage {
  state: number;
  message: string;
}

/**
 * Common result of the AutoMind API. It adds the ID of a new item and the
 * content.
 */
export interface MutationResponseResult<T = object | string>
  extends MutationResponseResultOnlyMessage {
  new_id: number | null;
  content: T | null;
}
