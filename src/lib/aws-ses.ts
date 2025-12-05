import type { SendEmailCommandInput } from "@aws-sdk/client-sesv2";
import { SESv2Client, SendEmailCommand } from "@aws-sdk/client-sesv2";

/**
 * Creates a bare-bones SESv2 client
 */
export const sesClient = new SESv2Client({
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID ?? "",
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY ?? "",
  },
  region: process.env.AWS_REGION ?? "",
});

/**
 * Sends an email using AWS SESv2
 */
async function sendEmail({ input }: SendEmailParams) {
  const command = new SendEmailCommand(input); // bare-bones command

  return sesClient.send(command);
}

interface SendEmailParams {
  /**
   * SendEmailCommand input
   *
   * Reference: {@link https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/Package/-aws-sdk-client-sesv2/Interface/SendEmailCommandInput/}
   */
  input: SendEmailCommandInput;
}

interface SimpleEmailParams {
  from: string;
  to: string[];
  subject: string;
  html?: string;
  text?: string;
  replyTo?: string[];
}

interface TemplateEmailParams {
  from: string;
  to: string[];
  templateName: string;
  templateData: Record<string, unknown>;
  replyTo?: string[];
}

/**
 * Sends an simple email
 */
export async function sendSimpleEmail({
  from,
  to,
  subject,
  html,
  text,
  replyTo,
}: SimpleEmailParams) {
  if (!html?.trim() && !text?.trim()) {
    throw new Error('Either "html" or "text" content must be provided.');
  }

  const input: SendEmailCommandInput = {
    FromEmailAddress: from,
    Destination: {
      ToAddresses: to,
    },
    ReplyToAddresses: replyTo,
    Content: {
      Simple: {
        Subject: {
          Data: subject,
          Charset: "UTF-8",
        },
        Body: {
          Html: html
            ? {
                Data: html,
                Charset: "UTF-8",
              }
            : undefined,
          Text: text
            ? {
                Data: text,
                Charset: "UTF-8",
              }
            : undefined,
        },
      },
    },
  };

  return sendEmail({ input });
}

/**
 * Sends an template email
 */
export async function sendTemplateEmail({
  from,
  to,
  templateName,
  templateData,
  replyTo,
}: TemplateEmailParams) {
  const input: SendEmailCommandInput = {
    FromEmailAddress: from,
    Destination: {
      ToAddresses: to,
    },
    ReplyToAddresses: replyTo,
    Content: {
      Template: {
        TemplateName: templateName,
        TemplateData: JSON.stringify(templateData),
      },
    },
  };

  return sendEmail({ input });
}
