import jwt from "jsonwebtoken";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { db } from "~/server/db";
import { env } from "~/server/env";
import { isTokenRevoked } from "~/server/utils/tokenRevocation";

function getCookieFromRequest(request: Request, cookieName: string): string | null {
  const cookieHeader = request.headers.get("cookie");
  if (!cookieHeader) {
    return null;
  }
  
  const cookies = cookieHeader.split(";").map(c => c.trim());
  const authCookie = cookies.find(c => c.startsWith(`${cookieName}=`));
  
  if (!authCookie) {
    return null;
  }
  
  return authCookie.substring(cookieName.length + 1);
}

export async function verifyAuth(request: Request | undefined) {
  if (!request) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "No request context available",
    });
  }
  
  // Extract token from httpOnly cookie
  const authToken = getCookieFromRequest(request, "auth_token");
  
  if (!authToken) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "No authentication token provided",
    });
  }
  
  try {
    // Check if token has been revoked
    const revoked = await isTokenRevoked(authToken);
    if (revoked) {
      throw new TRPCError({
        code: "UNAUTHORIZED",
        message: "Token has been revoked",
      });
    }
    
    // Verify JWT signature and expiration
    const verified = jwt.verify(authToken, env.JWT_SECRET);
    const parsed = z.object({ userId: z.number() }).parse(verified);
    
    // Verify user still exists in database
    const user = await db.adminUser.findUnique({
      where: { id: parsed.userId },
    });
    
    if (!user) {
      throw new TRPCError({
        code: "UNAUTHORIZED",
        message: "User not found",
      });
    }
    
    return { user, token: authToken };
  } catch (error) {
    if (error instanceof TRPCError) {
      throw error;
    }
    
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "Invalid or expired token",
    });
  }
}
