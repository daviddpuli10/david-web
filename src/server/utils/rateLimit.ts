import { TRPCError } from "@trpc/server";
import { redis } from "~/server/redis";

const RATE_LIMIT_WINDOW = 15 * 60; // 15 minutes in seconds
const MAX_ATTEMPTS = 5;

export async function checkLoginRateLimit(identifier: string): Promise<void> {
  const key = `login_attempts:${identifier}`;
  
  try {
    // Get current attempt count
    const attempts = await redis.get(key);
    const currentAttempts = attempts ? parseInt(attempts, 10) : 0;
    
    if (currentAttempts >= MAX_ATTEMPTS) {
      // Get TTL to show user when they can try again
      const ttl = await redis.ttl(key);
      const minutesLeft = Math.ceil(ttl / 60);
      
      throw new TRPCError({
        code: "TOO_MANY_REQUESTS",
        message: `Too many login attempts. Please try again in ${minutesLeft} minute${minutesLeft !== 1 ? 's' : ''}.`,
      });
    }
    
    // Increment attempt counter
    const newAttempts = await redis.incr(key);
    
    // Set expiry on first attempt
    if (newAttempts === 1) {
      await redis.expire(key, RATE_LIMIT_WINDOW);
    }
  } catch (error) {
    // If it's our TRPCError, re-throw it
    if (error instanceof TRPCError) {
      throw error;
    }
    
    // Log Redis errors but don't block login (fail open)
    console.error("Rate limit check failed:", error);
  }
}

export async function resetLoginRateLimit(identifier: string): Promise<void> {
  const key = `login_attempts:${identifier}`;
  
  try {
    await redis.del(key);
  } catch (error) {
    // Log but don't throw - this is not critical
    console.error("Failed to reset rate limit:", error);
  }
}
