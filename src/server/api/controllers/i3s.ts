import { UpdateObjectInputSchema } from "../schemas/i3s";
import { updateObjectService } from "../services/i3s";

import { protectedProcedure } from "@/server/trpc/procedure";

/** Updates the name and the description of an object of the user. */
export const updateObject = protectedProcedure.input(UpdateObjectInputSchema)
  .mutation(updateObjectService);
