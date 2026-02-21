import { baseProcedure } from "~/server/trpc/main";
import { db } from "~/server/db";

export const listCVExperience = baseProcedure.query(async () => {
  const experience = await db.cVExperience.findMany({
    orderBy: { order: "asc" },
  });

  return experience;
});
