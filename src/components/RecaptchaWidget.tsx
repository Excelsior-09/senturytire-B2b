"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { ShieldCheck } from "lucide-react";

interface GrecaptchaInstance {
  ready: (callback: () => void) => void;
  execute: (
    siteKeyOrWidgetId?: string | number,
    options?: { action?: string }
  ) => Promise<string> | void;
  render: (
    container: HTMLElement,
    parameters: {
      sitekey: string;
      size?: "invisible" | "normal" | "compact";
      callback?: (token: string) => void;
      "error-callback"?: () => void;
    }
  ) => number;
  reset: (widgetId?: number) => void;
}

declare global {
  interface Window {
    grecaptcha?: GrecaptchaInstance;
  }
}

export interface RecaptchaWidgetHandle {
  execute: () => Promise<string>;
  reset: () => void;
}

const RECAPTCHA_SCRIPT_ID = "google-recaptcha-v3-script";
const BUILD_TIME_SITE_KEY =
  process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim() || "";

const RecaptchaWidget = forwardRef<RecaptchaWidgetHandle>(
  function RecaptchaWidget(_props, ref) {
    const invisibleContainerRef = useRef<HTMLDivElement | null>(null);
    const invisibleWidgetIdRef = useRef<number | null>(null);
    const pendingResolveRef = useRef<((token: string) => void) | null>(null);
    const pendingRejectRef = useRef<((err: Error) => void) | null>(null);

    const [siteKey, setSiteKey] = useState<string>(BUILD_TIME_SITE_KEY);
    const [resolvingKey, setResolvingKey] = useState<boolean>(
      !BUILD_TIME_SITE_KEY
    );
    const [scriptReady, setScriptReady] = useState<boolean>(false);
    const [loadError, setLoadError] = useState<boolean>(false);

    // Fallback runtime lookup if NEXT_PUBLIC_RECAPTCHA_SITE_KEY wasn't inlined at build time
    useEffect(() => {
      if (BUILD_TIME_SITE_KEY) return;
      let active = true;

      fetch("/api/recaptcha-config", { cache: "no-store" })
        .then((res) => (res.ok ? res.json() : { siteKey: "" }))
        .then((data: { siteKey?: string }) => {
          if (!active) return;
          if (data?.siteKey?.trim()) {
            setSiteKey(data.siteKey.trim());
          }
        })
        .catch(() => {
          // Handled by fallback unconfigured notice
        })
        .finally(() => {
          if (active) setResolvingKey(false);
        });

      return () => {
        active = false;
      };
    }, []);

    useEffect(() => {
      if (!siteKey) return;

      let cancelled = false;

      const markReady = () => {
        if (!window.grecaptcha?.ready) return;
        window.grecaptcha.ready(() => {
          if (!cancelled) {
            setScriptReady(true);
            setLoadError(false);
          }
        });
      };

      if (window.grecaptcha?.execute) {
        markReady();
        return () => {
          cancelled = true;
        };
      }

      let script = document.getElementById(
        RECAPTCHA_SCRIPT_ID
      ) as HTMLScriptElement | null;

      if (!script) {
        script = document.createElement("script");
        script.id = RECAPTCHA_SCRIPT_ID;
        script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(
          siteKey
        )}&hl=en`;
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }

      const handleLoad = () => markReady();
      const handleError = () => {
        if (!cancelled) setLoadError(true);
      };

      script.addEventListener("load", handleLoad);
      script.addEventListener("error", handleError);

      const interval = window.setInterval(() => {
        if (window.grecaptcha?.execute) {
          window.clearInterval(interval);
          markReady();
        }
      }, 250);

      return () => {
        cancelled = true;
        window.clearInterval(interval);
        script?.removeEventListener("load", handleLoad);
        script?.removeEventListener("error", handleError);
      };
    }, [siteKey]);

    const executeInvisibleFallback = (): Promise<string> => {
      return new Promise((resolve, reject) => {
        if (!window.grecaptcha?.render || !invisibleContainerRef.current) {
          reject(new Error("reCAPTCHA widget unavailable."));
          return;
        }

        pendingResolveRef.current = resolve;
        pendingRejectRef.current = reject;

        try {
          if (invisibleWidgetIdRef.current === null) {
            invisibleWidgetIdRef.current = window.grecaptcha.render(
              invisibleContainerRef.current,
              {
                sitekey: siteKey,
                size: "invisible",
                callback: (token: string) => {
                  pendingResolveRef.current?.(token);
                  pendingResolveRef.current = null;
                  pendingRejectRef.current = null;
                },
                "error-callback": () => {
                  pendingRejectRef.current?.(
                    new Error("reCAPTCHA verification failed.")
                  );
                  pendingResolveRef.current = null;
                  pendingRejectRef.current = null;
                },
              }
            );
          } else {
            window.grecaptcha.reset(invisibleWidgetIdRef.current);
          }

          window.grecaptcha.execute(invisibleWidgetIdRef.current);
        } catch (err) {
          pendingResolveRef.current = null;
          pendingRejectRef.current = null;
          reject(
            err instanceof Error
              ? err
              : new Error("reCAPTCHA execution failed.")
          );
        }
      });
    };

    useImperativeHandle(ref, () => ({
      execute: async () => {
        if (!siteKey) {
          throw new Error("Security verification is not configured.");
        }
        if (typeof window === "undefined" || !window.grecaptcha) {
          throw new Error(
            "Google reCAPTCHA could not be loaded. Please disable blockers or refresh the page."
          );
        }

        await new Promise<void>((resolve) => {
          window.grecaptcha!.ready(() => resolve());
        });

        try {
          // Primary path: reCAPTCHA v3 token generation
          const token = await Promise.race([
            Promise.resolve(
              window.grecaptcha.execute(siteKey, {
                action: "contact_enquiry",
              }) as Promise<string>
            ),
            new Promise<never>((_, reject) =>
              window.setTimeout(
                () => reject(new Error("reCAPTCHA verification timed out.")),
                12000
              )
            ),
          ]);

          if (typeof token === "string" && token.trim().length > 10) {
            return token;
          }
          throw new Error("Empty reCAPTCHA token.");
        } catch {
          // Fallback path: reCAPTCHA v2 Invisible widget execution
          return await executeInvisibleFallback();
        }
      },
      reset: () => {
        if (
          typeof window !== "undefined" &&
          window.grecaptcha &&
          invisibleWidgetIdRef.current !== null
        ) {
          try {
            window.grecaptcha.reset(invisibleWidgetIdRef.current);
          } catch {
            // Ignore reset errors
          }
        }
      },
    }));

    if (resolvingKey) {
      return (
        <div className="rounded-sm border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-500">
          Initializing Google reCAPTCHA security protection...
        </div>
      );
    }

    if (!siteKey) {
      return (
        <div className="rounded-sm border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
          Security verification is not configured. Please ensure{" "}
          <code>NEXT_PUBLIC_RECAPTCHA_SITE_KEY</code> is set and redeploy, or
          contact{" "}
          <span className="font-semibold">admin@toumitrading.org</span>{" "}
          directly.
        </div>
      );
    }

    return (
      <div>
        <div ref={invisibleContainerRef} />
        <div className="flex items-start gap-2.5 rounded-sm border border-slate-200 bg-[#f4f6f9] px-3.5 py-2.5 text-xs text-slate-600">
          <ShieldCheck
            className={`mt-0.5 h-4 w-4 shrink-0 ${
              scriptReady ? "text-[#0a509d]" : "text-slate-400"
            }`}
            aria-hidden="true"
          />
          <p className="leading-relaxed">
            Protected by Google reCAPTCHA anti-spam verification. Google{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0a509d] underline"
            >
              Privacy Policy
            </a>{" "}
            and{" "}
            <a
              href="https://policies.google.com/terms"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0a509d] underline"
            >
              Terms of Service
            </a>{" "}
            apply.
          </p>
        </div>
        {loadError && (
          <p className="mt-1.5 text-xs font-medium text-red-600">
            Could not load Google reCAPTCHA. Please disable ad/script blockers
            or refresh the page before submitting.
          </p>
        )}
      </div>
    );
  }
);

export default RecaptchaWidget;
