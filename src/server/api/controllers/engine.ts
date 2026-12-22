import { protectedProcedure } from "@/server/trpc/procedure";

/**
 * Returns the engines of the user and the engines of the system, newest first.
 */
export const getManyEngines = protectedProcedure.query(async ({ ctx }) => {
  const engines = await ctx.prismaAdmin.vd_ML_Engine.findMany({
    where: {
      OR: [
        {
          owner_mid: Number(ctx.session.user.id),
        },
        {
          engine_type: "system",
        },
      ],
    },

    orderBy: { created_at: "desc" },
  });

  return engines;
});
