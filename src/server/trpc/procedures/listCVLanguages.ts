import { baseProcedure } from "~/server/trpc/main";
import { db } from "~/server/db";

export const listCVLanguages = baseProcedure.query(async () => {
  const languages = await db.cVLanguage.findMany({
    orderBy: { order: "asc" },
  });

  return languages;
});
