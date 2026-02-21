import { z } from "zod";
import { TRPCError } from "@trpc/server";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import { db } from "~/server/db";
import { env } from "~/server/env";
import { baseProcedure } from "~/server/trpc/main";
import { checkLoginRateLimit, resetLoginRateLimit } from "~/server/utils/rateLimit";

function getClientIp(request: Request): string {
  // Try to get real IP from headers (for reverse proxy scenarios)
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  
  const realIp = request.headers.get("x-real-ip");
  if (realIp) {
    return realIp;
  }
  
  // Fallback to "unknown" - in production this should be properly configured
  return "unknown";
}

export const adminLogin = baseProcedure
  .input(
    z.object({
      username: z.string().min(1, "Username is required"),
      password: z.string().min(1, "Password is required"),
    })
  )
  .mutation(async ({ input, ctx }) => {
    // Get client IP for rate limiting
    const clientIp = ctx.req ? getClientIp(ctx.req) : "unknown";
    
    // Check rate limit before processing login
    await checkLoginRateLimit(clientIp);
    
    const user = await db.adminUser.findUnique({
      where: { username: input.username },
    });

    if (!user) {
      throw new TRPCError({
        code: "UNAUTHORIZED",
        message: "Invalid credentials",
      });
    }

    const isValidPassword = await bcryptjs.compare(input.password, user.password);

    if (!isValidPassword) {
      throw new TRPCError({
        code: "UNAUTHORIZED",
        message: "Invalid credentials",
      });
    }

    // Generate JWT token
    const token = jwt.sign({ userId: user.id }, env.JWT_SECRET, {
      expiresIn: "7d", // Reduced from 30d per security audit
    });
    
    // Reset rate limit on successful login
    await resetLoginRateLimit(clientIp);
    
    // Create Set-Cookie header for httpOnly cookie
    const cookieHeader = [
      `auth_token=${token}`,
      "HttpOnly",
      "Secure", // Only send over HTTPS
      "SameSite=Strict", // CSRF protection
      "Path=/",
      `Max-Age=${7 * 24 * 60 * 60}`, // 7 days in seconds
    ].join("; ");

    return {
      success: true,
      message: "Login successful",
      headers: {
        "Set-Cookie": cookieHeader,
      },
    };
  });
