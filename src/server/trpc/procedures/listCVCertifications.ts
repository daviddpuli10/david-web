import { baseProcedure } from "~/server/trpc/main";
import { db } from "~/server/db";

export const listCVCertifications = baseProcedure.query(async () => {
  const certifications = await db.cVCertification.findMany({
    orderBy: { order: "asc" },
  });

  return certifications;
});
