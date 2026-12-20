import type { ContactRecord, QuoteRecord } from "@/lib/inquiries";

export interface NotificationResult {
  sent: boolean;
  channels: Array<"webhook" | "email" | "log">;
}

export function getNotificationConfigStatus() {
  return {
    webhookConfigured: Boolean(process.env.NEXORA_NOTIFICATION_WEBHOOK_URL),
    emailConfigured: Boolean(
      process.env.RESEND_API_KEY && process.env.CONTACT_NOTIFICATION_EMAIL
    ),
  };
}

function formatSummaryText(record: ContactRecord | QuoteRecord): string {
  const lines = [
    `New NEXORA ${record.type === "quote" ? "Quote Request" : "Contact Enquiry"} (${record.referenceCode})`,
    `Name: ${record.fullName}`,
    `Email: ${record.email}`,
    `Phone: ${record.phone}`,
    `Company: ${record.companyName}`,
    `Service: ${record.serviceRequired}`,
    `Budget: ${record.projectBudget}`,
  ];

  if (record.type === "quote") {
    lines.push(`Project Type: ${record.projectType}`);
    lines.push(`Timeline: ${record.timeline}`);
    lines.push(`Preferred Contact: ${record.preferredContactMethod}`);
    if (record.features.length > 0) {
      lines.push(`Features: ${record.features.join(", ")}`);
    }
    if (record.referenceUrl) {
      lines.push(`Reference URL: ${record.referenceUrl}`);
    }
  }

  lines.push(`Description: ${record.projectDescription}`);
  return lines.join("\n");
}

export async function dispatchInquiryNotification(
  record: ContactRecord | QuoteRecord
): Promise<NotificationResult> {
  const channels: Array<"webhook" | "email" | "log"> = [];
  const webhookUrl = process.env.NEXORA_NOTIFICATION_WEBHOOK_URL?.trim();
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const notifyEmail = process.env.CONTACT_NOTIFICATION_EMAIL?.trim();
  const fromEmail =
    process.env.EMAIL_FROM?.trim() || "NEXORA <onboarding@resend.dev>";

  const tasks: Promise<void>[] = [];

  if (webhookUrl) {
    tasks.push(
      fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: record.type === "quote" ? "quote.created" : "contact.created",
          referenceCode: record.referenceCode,
          text: formatSummaryText(record),
          data: record,
        }),
        signal: AbortSignal.timeout(5000),
      })
        .then((res) => {
          if (res.ok) channels.push("webhook");
          else
            console.warn(
              `[nexora-notify] Webhook responded with ${res.status}`
            );
        })
        .catch((err) => {
          console.warn("[nexora-notify] Webhook dispatch failed:", err);
        })
    );
  }

  if (resendApiKey && notifyEmail) {
    const subject =
      record.type === "quote"
        ? `[NEXORA Quote ${record.referenceCode}] ${record.serviceRequired} — ${record.companyName}`
        : `[NEXORA Contact ${record.referenceCode}] ${record.serviceRequired} — ${record.fullName}`;

    tasks.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [notifyEmail],
          reply_to: record.email,
          subject,
          text: formatSummaryText(record),
        }),
        signal: AbortSignal.timeout(5000),
      })
        .then((res) => {
          if (res.ok) channels.push("email");
          else
            console.warn(
              `[nexora-notify] Resend API responded with ${res.status}`
            );
        })
        .catch((err) => {
          console.warn("[nexora-notify] Email dispatch failed:", err);
        })
    );
  }

  if (tasks.length > 0) {
    await Promise.all(tasks);
  }

  if (channels.length === 0) {
    channels.push("log");
    console.info(
      `[nexora-notify] Recorded ${record.type} ${record.referenceCode} (${record.serviceRequired}) from ${record.companyName}`
    );
  }

  return {
    sent: channels.includes("webhook") || channels.includes("email"),
    channels,
  };
}
