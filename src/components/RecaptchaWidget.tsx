"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

interface GrecaptchaInstance {
  ready: (callback: () => void) => void;
  render: (
    container: HTMLElement,
    parameters: {
      sitekey: string;
      theme?: "light" | "dark";
      callback?: (token: string) => void;
      "expired-callback"?: () => void;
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
  reset: () => void;
}

interface RecaptchaWidgetProps {
  onVerify: (token: string) => void;
  onExpire: () => void;
  onError?: () => void;
}

const RECAPTCHA_SCRIPT_ID = "google-recaptcha-v2-script";
const BUILD_TIME_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim() || "";

const RecaptchaWidget = forwardRef<RecaptchaWidgetHandle, RecaptchaWidgetProps>(
  function RecaptchaWidget({ onVerify, onExpire, onError }, ref) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const widgetIdRef = useRef<number | null>(null);
    const callbacksRef = useRef({ onVerify, onExpire, onError });
    const [siteKey, setSiteKey] = useState<string>(BUILD_TIME_SITE_KEY);
    const [resolvingKey, setResolvingKey] = useState<boolean>(!BUILD_TIME_SITE_KEY);
    const [loadError, setLoadError] = useState(false);

    useEffect(() => {
      callbacksRef.current = { onVerify, onExpire, onError };
    }, [onVerify, onExpire, onError]);

    useImperativeHandle(ref, () => ({
      reset: () => {
        if (
          typeof window !== "undefined" &&
          window.grecaptcha &&
          widgetIdRef.current !== null
        ) {
          try {
            window.grecaptcha.reset(widgetIdRef.current);
          } catch {
            // Ignore reset errors if widget unmounted
          }
        }
      },
    }));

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

      const renderWidget = () => {
        if (
          cancelled ||
          !containerRef.current ||
          widgetIdRef.current !== null ||
          !window.grecaptcha?.render
        ) {
          return;
        }

        window.grecaptcha.ready(() => {
          if (
            cancelled ||
            !containerRef.current ||
            widgetIdRef.current !== null
          ) {
            return;
          }
          try {
            widgetIdRef.current = window.grecaptcha!.render(
              containerRef.current,
              {
                sitekey: siteKey,
                theme: "light",
                callback: (token: string) => callbacksRef.current.onVerify(token),
                "expired-callback": () => callbacksRef.current.onExpire(),
                "error-callback": () => {
                  setLoadError(true);
                  callbacksRef.current.onError?.();
                },
              }
            );
          } catch {
            setLoadError(true);
          }
        });
      };

      if (window.grecaptcha?.render) {
        renderWidget();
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
        script.src =
          "https://www.google.com/recaptcha/api.js?render=explicit&hl=en";
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }

      const handleLoad = () => renderWidget();
      const handleError = () => {
        if (!cancelled) setLoadError(true);
      };

      script.addEventListener("load", handleLoad);
      script.addEventListener("error", handleError);

      // Fallback poll in case script finished loading before listener attached
      const interval = window.setInterval(() => {
        if (window.grecaptcha?.render) {
          window.clearInterval(interval);
          renderWidget();
        }
      }, 250);

      return () => {
        cancelled = true;
        window.clearInterval(interval);
        script?.removeEventListener("load", handleLoad);
        script?.removeEventListener("error", handleError);
      };
    }, [siteKey]);

    if (resolvingKey) {
      return (
        <div className="flex min-h-[78px] items-center rounded-sm border border-slate-200 bg-slate-50 px-4 text-xs text-slate-500">
          Loading security verification...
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
        <div ref={containerRef} className="min-h-[78px]" />
        {loadError && (
          <p className="mt-1.5 text-xs font-medium text-red-600">
            Could not load Google reCAPTCHA. Please disable blockers or refresh
            the page to verify.
          </p>
        )}
      </div>
    );
  }
);

export default RecaptchaWidget;
