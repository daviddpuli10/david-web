import jwt from "jsonwebtoken";
import { redis } from "~/server/redis";
import { env } from "~/server/env";

export async function revokeToken(token: string): Promise<void> {
  try {
    // Decode token to get expiration (don't verify since we're revoking it anyway)
    const decoded = jwt.decode(token) as { exp?: number } | null;
    
    if (!decoded || !decoded.exp) {
      // If we can't decode or no expiration, store for 30 days (max token lifetime)
      const thirtyDaysInSeconds = 30 * 24 * 60 * 60;
      await redis.setEx(`revoked_token:${token}`, thirtyDaysInSeconds, "1");
      return;
    }
    
    // Calculate TTL: time until token would naturally expire
    const now = Math.floor(Date.now() / 1000);
    const ttl = decoded.exp - now;
    
    // Only store if token hasn't already expired
    if (ttl > 0) {
      await redis.setEx(`revoked_token:${token}`, ttl, "1");
    }
  } catch (error) {
    console.error("Failed to revoke token:", error);
    // Fail closed - throw error so logout doesn't appear successful if revocation fails
    throw new Error("Failed to revoke token");
  }
}

export async function isTokenRevoked(token: string): Promise<boolean> {
  try {
    const result = await redis.get(`revoked_token:${token}`);
    return result !== null;
  } catch (error) {
    console.error("Failed to check token revocation:", error);
    // Fail closed - if we can't check, treat as revoked for security
    return true;
  }
}
