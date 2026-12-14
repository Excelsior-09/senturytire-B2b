import type { SanitizedContactPayload } from "./validation";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function formatTelegramEnquiryMessage(
  payload: SanitizedContactPayload,
  submittedAt: Date = new Date()
): string {
  const timestamp = submittedAt.toISOString().replace("T", " ").replace(/\.\d{3}Z$/, " UTC");

  const lines = [
    "<b>NEW SENTURY B2B BUSINESS ENQUIRY</b>",
    "",
    "<b>COMPANY INFORMATION</b>",
    `Company Name: ${escapeHtml(payload.companyName)}`,
    `Company Website: ${escapeHtml(payload.companyWebsite || "Not provided")}`,
    `Country: ${escapeHtml(payload.country)}`,
    `Business Type: ${escapeHtml(payload.businessType)}`,
    "",
    "<b>CONTACT INFORMATION</b>",
    `Contact Person: ${escapeHtml(payload.contactName)}`,
    `Business Email: ${escapeHtml(payload.businessEmail)}`,
    `Business Phone: ${escapeHtml(payload.businessPhone || "Not provided")}`,
    "",
    "<b>PRODUCT REQUIREMENTS</b>",
    `Interested Products: ${escapeHtml(payload.interestedProducts.join(", "))}`,
    `Estimated Purchasing Volume: ${escapeHtml(payload.estimatedVolume)}`,
    "",
    "<b>MESSAGE</b>",
    `Additional Requirements: ${escapeHtml(payload.additionalMessage || "None provided")}`,
    "",
    "<b>SUBMISSION INFORMATION</b>",
    `Submission Date: ${escapeHtml(timestamp)}`,
    "Lead Source: Sentury B2B Website",
  ];

  return lines.join("\n");
}

export interface TelegramDeliveryResult {
  delivered: boolean;
  errorCode?: "MISSING_CONFIG" | "UPSTREAM_ERROR" | "NETWORK_ERROR";
}

export async function sendTelegramEnquiry(
  payload: SanitizedContactPayload
): Promise<TelegramDeliveryResult> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!token || !chatId) {
    console.error("[Telegram] Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID environment variable.");
    return { delivered: false, errorCode: "MISSING_CONFIG" };
  }

  const endpoint = `https://api.telegram.org/bot${token}/sendMessage`;
  const text = formatTelegramEnquiryMessage(payload);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      console.error("[Telegram] Non-2xx status from Telegram API:", response.status);
      return { delivered: false, errorCode: "UPSTREAM_ERROR" };
    }

    const result = (await response.json()) as { ok?: boolean; description?: string };
    if (!result?.ok) {
      console.error("[Telegram] Telegram API rejected message:", result?.description ?? "Unknown error");
      return { delivered: false, errorCode: "UPSTREAM_ERROR" };
    }

    return { delivered: true };
  } catch (err) {
    console.error("[Telegram] Network or timeout error sending message:", err instanceof Error ? err.message : "Unknown");
    return { delivered: false, errorCode: "NETWORK_ERROR" };
  }
}
