import { baseProcedure } from "~/server/trpc/main";
import { db } from "~/server/db";

export const listCVEducation = baseProcedure.query(async () => {
  const education = await db.cVEducation.findMany({
    orderBy: { order: "asc" },
  });

  return education;
});
