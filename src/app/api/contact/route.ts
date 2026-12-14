import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rateLimit";
import { verifyRecaptchaToken } from "@/lib/recaptcha";
import { sendTelegramEnquiry } from "@/lib/telegram";
import { validateContactSubmission } from "@/lib/validation";

function getClientIdentifier(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const firstIp = forwarded.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown-client";
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Invalid request payload. Please check your form details and try again.",
      },
      { status: 400 }
    );
  }

  const clientIp = getClientIdentifier(request);
  const rateCheck = checkRateLimit(clientIp);
  if (!rateCheck.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: `Too many enquiry submissions. Please wait ${rateCheck.retryAfterSeconds} seconds before trying again.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateCheck.retryAfterSeconds) },
      }
    );
  }

  const validation = validateContactSubmission(body);
  if (!validation.ok) {
    return NextResponse.json(
      {
        ok: false,
        message: validation.isSpam
          ? "Your submission could not be processed. Please email admin@toumitrading.org directly if you need assistance."
          : "Please correct the highlighted fields and try again.",
        errors: validation.isSpam ? undefined : validation.errors,
      },
      { status: 400 }
    );
  }

  const recaptchaToken =
    body && typeof body === "object"
      ? (body as Record<string, unknown>).recaptchaToken
      : undefined;

  const recaptchaResult = await verifyRecaptchaToken(recaptchaToken, clientIp);
  if (!recaptchaResult.verified) {
    if (
      recaptchaResult.errorCode === "MISSING_CONFIG" ||
      recaptchaResult.errorCode === "UPSTREAM_ERROR"
    ) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Security verification is temporarily unavailable. Please try again shortly or email admin@toumitrading.org directly.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        ok: false,
        message: "Please complete the Google reCAPTCHA verification and try again.",
        errors: {
          recaptcha:
            recaptchaResult.errorCode === "MISSING_TOKEN"
              ? "Please complete the Google reCAPTCHA check."
              : "reCAPTCHA verification expired or failed. Please check the box again.",
        },
      },
      { status: 400 }
    );
  }

  const telegramResult = await sendTelegramEnquiry(validation.data);
  if (!telegramResult.delivered) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "We could not deliver your enquiry through our automated notification channel at this moment. Please try again shortly or contact us directly at admin@toumitrading.org.",
      },
      { status: 503 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      message:
        "Thank you for your business enquiry. Your information has been submitted successfully. We will review your request through the appropriate business contact channel.",
    },
    { status: 200 }
  );
}
