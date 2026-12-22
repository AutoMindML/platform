import { AppAPICallSchema } from "../schemas/app";
import { testAutoMindAppWithJSONResponse } from "../services/app";
import { FetchAutoMindServerWithCommonResponse } from "../services/automind";

import { z } from "zod";

import { protectedProcedure } from "@/server/trpc/procedure";

/**
 * Creates an app for a project. The app has a deployment ID and an API key for
 * calls to the models of the project.
 */
export const createApp = protectedProcedure.input(
  z.object({
    project_id: z.number(),
    name: z.string(),
    des: z.string(),
  }),
).mutation(async ({ input, ctx }) => {
  return await FetchAutoMindServerWithCommonResponse(
    {
      path: "/api/app",
      method: "POST",
      ctx,
      body: input,
    },
  );
});

/** Deletes an app by its ID. */
export const deleteApp = protectedProcedure.input(
  z.number(),
).mutation(async ({ input, ctx }) => {
  return await FetchAutoMindServerWithCommonResponse({
    path: "/api/app",
    ctx,
    method: "DELETE",
    body: { app_id: input },
  });
});

/** Returns the first app of a project that the user owns. */
export const getAppInfo = protectedProcedure.input(z.number()).query(
  async ({ input, ctx }) => {
    return await ctx.prismaAdmin.vd_App_Prediction.findFirst({
      where: {
        project_id: input,
        owner_mid: Number(ctx.session.user.id),
      },
    });
  },
);

/** Returns all apps of the user. */
export const getManyApps = protectedProcedure.query(async ({ ctx }) => {
  const apps = await ctx.prismaAdmin.vd_App_Prediction.findMany({
    where: {
      owner_mid: Number(ctx.session.user.id),
    },
  });

  return apps;
});

/** Calls a deployed app with an API key, to test it. */
export const appAPICall = protectedProcedure.input(
  AppAPICallSchema,
).mutation(async ({ input }) => {
  return await testAutoMindAppWithJSONResponse({
    apiKey: input.api_key,
    deploymentId: input.deployment_id,
    body: input.body,
  });
});
