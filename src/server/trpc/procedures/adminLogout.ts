import { baseProcedure } from "~/server/trpc/main";
import { verifyAuth } from "~/server/utils/auth";
import { revokeToken } from "~/server/utils/tokenRevocation";

export const adminLogout = baseProcedure
  .mutation(async ({ ctx }) => {
    // Verify and get the current token
    const { token } = await verifyAuth(ctx.req);
    
    // Add token to revocation list
    await revokeToken(token);
    
    // Create Set-Cookie header to clear the cookie
    const cookieHeader = [
      "auth_token=",
      "HttpOnly",
      "Secure",
      "SameSite=Strict",
      "Path=/",
      "Max-Age=0", // Expire immediately
    ].join("; ");

    return {
      success: true,
      message: "Logout successful",
      headers: {
        "Set-Cookie": cookieHeader,
      },
    };
  });
