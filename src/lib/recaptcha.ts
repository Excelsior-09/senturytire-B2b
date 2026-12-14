export interface RecaptchaVerificationResult {
  verified: boolean;
  score?: number;
  errorCode?:
    | "MISSING_CONFIG"
    | "MISSING_TOKEN"
    | "INVALID_TOKEN"
    | "LOW_SCORE"
    | "ACTION_MISMATCH"
    | "UPSTREAM_ERROR";
}

interface GoogleSiteVerifyResponse {
  success?: boolean;
  score?: number;
  action?: string;
  "error-codes"?: string[];
}

const MIN_V3_SCORE = 0.5;
const EXPECTED_ACTION = "contact_enquiry";

export async function verifyRecaptchaToken(
  token: unknown,
  remoteIp?: string
): Promise<RecaptchaVerificationResult> {
  const secretKey = process.env.RECAPTCHA_SECRET_KEY?.trim();
  if (!secretKey) {
    console.error("[reCAPTCHA] Missing RECAPTCHA_SECRET_KEY environment variable.");
    return { verified: false, errorCode: "MISSING_CONFIG" };
  }

  if (typeof token !== "string" || token.trim().length < 10 || token.length > 4096) {
    return { verified: false, errorCode: "MISSING_TOKEN" };
  }

  const params = new URLSearchParams({
    secret: secretKey,
    response: token.trim(),
  });

  if (remoteIp && remoteIp !== "unknown-client") {
    params.set("remoteip", remoteIp);
  }

  try {
    const response = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      console.error("[reCAPTCHA] Non-2xx status from siteverify:", response.status);
      return { verified: false, errorCode: "UPSTREAM_ERROR" };
    }

    const result = (await response.json()) as GoogleSiteVerifyResponse;
    if (!result?.success) {
      console.warn("[reCAPTCHA] Verification failed:", result?.["error-codes"] ?? []);
      return { verified: false, errorCode: "INVALID_TOKEN" };
    }

    // For reCAPTCHA v3 responses, enforce action & minimum confidence score
    if (result.action && result.action !== EXPECTED_ACTION) {
      console.warn("[reCAPTCHA] Unexpected action:", result.action);
      return { verified: false, errorCode: "ACTION_MISMATCH" };
    }

    if (typeof result.score === "number") {
      if (result.score < MIN_V3_SCORE) {
        console.warn("[reCAPTCHA] Low v3 score rejected:", result.score);
        return { verified: false, score: result.score, errorCode: "LOW_SCORE" };
      }
      return { verified: true, score: result.score };
    }

    return { verified: true };
  } catch (err) {
    console.error(
      "[reCAPTCHA] Network or timeout error verifying token:",
      err instanceof Error ? err.message : "Unknown"
    );
    return { verified: false, errorCode: "UPSTREAM_ERROR" };
  }
}
