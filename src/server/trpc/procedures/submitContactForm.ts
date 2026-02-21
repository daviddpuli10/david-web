import { z } from "zod";
import { db } from "~/server/db";
import { baseProcedure } from "~/server/trpc/main";

export const submitContactForm = baseProcedure
  .input(
    z.object({
      name: z.string().min(1, "El nombre es requerido"),
      email: z.string().email("Email inválido"),
      subject: z.string().min(1, "El asunto es requerido"),
      message: z.string().min(10, "El mensaje debe tener al menos 10 caracteres"),
    })
  )
  .mutation(async ({ input }) => {
    await db.contactSubmission.create({
      data: {
        name: input.name,
        email: input.email,
        subject: input.subject,
        message: input.message,
      },
    });

    return {
      success: true,
      message: "Mensaje enviado correctamente",
    };
  });
