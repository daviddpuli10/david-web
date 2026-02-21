import { baseProcedure } from "~/server/trpc/main";
import { db } from "~/server/db";

export const listCVActivities = baseProcedure.query(async () => {
  const activities = await db.cVActivity.findMany({
    orderBy: { order: "asc" },
  });

  return activities;
});
