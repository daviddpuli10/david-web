import { baseProcedure } from "~/server/trpc/main";
import { db } from "~/server/db";

export const listCVSkills = baseProcedure.query(async () => {
  const skills = await db.cVSkill.findMany({
    orderBy: { order: "asc" },
  });

  return skills;
});
