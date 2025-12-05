import { render } from "@react-email/components";
import { APIError } from "better-auth/api";
import { emailOTP } from "better-auth/plugins/email-otp";
import { sendSimpleEmail } from "@/lib/aws-ses";

export const emailOtpPlugin = emailOTP({
  sendVerificationOnSignUp: true,
  disableSignUp: false,
  otpLength: 6,
  allowedAttempts: 6,
  expiresIn: 10 * 60,
  async sendVerificationOTP({ email, otp, type }, _request) {
    switch (type) {
      case "sign-in": {
        try {
          const subject = `${otp} - ${service.name} Login Verification`;
          const loginEmailHtml = await render(); // <- Put your email component

          // Production
          await sendSimpleEmail({
            to: [email],
            from: YOUR_EMAIL_FROM, // <- Your email from (e.g. noreply@example.com)
            subject: subject,
            html: loginEmailHtml,
          });
        } catch (err) {
          console.error("[ERROR] EMAIL_SEND_FAILED: ", {
            type,
            email,
            error: err,
          });
          throw new APIError(
            "BAD_GATEWAY",
            {
              code: "EMAIL_SEND_FAILED",
              message: "Failed to send email",
            },
            undefined,
            502,
          );
        }
        break;
      }
      case "email-verification": {
        //
        // Not used yet
        //
        break;
      }
      case "forget-password": {
        //
        // Not used yet
        //
        break;
      }
      default: {
        throw new APIError("INTERNAL_SERVER_ERROR", {
          message: `Unsupported OTP type: ${type as string}`,
        });
      }
    }
  },
});
