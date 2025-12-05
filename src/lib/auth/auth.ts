import { betterAuth } from "better-auth";
import { emailOtpPlugin } from "./plugins/email-otp";

/**
 * Better Auth instance
 */
export const auth = betterAuth({
  // ... your configs

  plugins: [emailOtpPlugin],
  rateLimit: {
    enabled: true,
    storage: "secondary-storage", // Choose your storage
    modelName: "rateLimit",
    window: 60,
    max: 60,
    customRules: {
      "/email-otp/send-verification-otp": {
        window: 30,
        max: 2,
      },
    },
  },

  // ... your other configs
});
