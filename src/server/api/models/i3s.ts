import {
  UpdateClassInputSchema,
  UpdateObjectInputSchema,
} from "../schemas/i3s";

import { PrismaClient } from "@prisma/client";
import { z } from "zod";

import { TRPCContextWithSession } from "@/server/trpc/procedure";

/** New name and description of an I3S class, such as a project. */
type UpdateClassInputProps = z.infer<typeof UpdateClassInputSchema>;
/** New name and description of an I3S object, such as a dataset or a model. */
type UpdateObjectInputProps = z.infer<typeof UpdateObjectInputSchema>;
/** Arguments that tRPC passes to a service of a protected procedure. */
type ProcedureContextWithSession<T> = {
  input: T;
  ctx: TRPCContextWithSession;
};
/**
 * Arguments of a repository function: the Prisma client, the input and the ID
 * of the user.
 */
type DBInputProps<T> = {
  p: PrismaClient;
  input: T;
  userId: string;
};

export {
  type DBInputProps,
  type ProcedureContextWithSession,
  type UpdateClassInputProps,
  type UpdateObjectInputProps,
};
