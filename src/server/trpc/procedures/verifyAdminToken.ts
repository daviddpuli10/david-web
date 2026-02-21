import { baseProcedure } from "~/server/trpc/main";
import { verifyAuth } from "~/server/utils/auth";

export const verifyAdminToken = baseProcedure
  .query(async ({ ctx }) => {
    const { user } = await verifyAuth(ctx.req);

    return {
      valid: true,
      userId: user.id,
      username: user.username,
    };
  });
