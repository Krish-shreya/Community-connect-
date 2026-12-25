import React, { useEffect, useState } from 'react';
import { RefreshCw, WifiOff } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { useLanguage } from '../i18n/LanguageContext';

interface SplashScreenProps {
  message?: string;
  subtitle?: string;
  showRetryAfterMs?: number;
  onRetry?: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({
  message,
  subtitle,
  showRetryAfterMs = 12000,
  onRetry,
}) => {
  const { t } = useLanguage();
  const [stalled, setStalled] = useState(false);

  const displayMessage = message || t.splash.connecting;
  const displaySubtitle = subtitle || t.splash.subtitle;

  useEffect(() => {
    setStalled(false);
    const timer = window.setTimeout(() => {
      setStalled(true);
    }, showRetryAfterMs);
    return () => window.clearTimeout(timer);
  }, [showRetryAfterMs]);

  const handleRetry = () => {
    setStalled(false);
    if (onRetry) {
      onRetry();
    } else {
      window.location.reload();
    }
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 text-slate-900 dark:bg-slate-950 dark:text-slate-100"
    >
      <div className="flex w-full max-w-sm flex-col items-center text-center">
        <div className="relative flex items-center justify-center">
          <div className="absolute h-20 w-20 rounded-2xl bg-teal-600/10 motion-safe:animate-ping [animation-duration:2.2s] dark:bg-teal-400/10" />
          <BrandMark className="relative h-14 w-14 shadow-sm" animated />
        </div>

        <h1 className="font-display mt-5 text-2xl font-bold tracking-tight text-slate-900 motion-safe:animate-[cc-fade-up_500ms_ease-out_120ms_both] dark:text-slate-100">
          {t.common.brandName}
        </h1>
        <p className="mt-1 text-xs font-medium tracking-wide text-teal-700 motion-safe:animate-[cc-fade-up_500ms_ease-out_200ms_both] dark:text-teal-400">
          {displaySubtitle}
        </p>

        {!stalled ? (
          <div className="mt-7 flex w-full max-w-[220px] flex-col items-center gap-3 motion-safe:animate-[cc-fade-up_500ms_ease-out_280ms_both]">
            <div className="h-1 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div className="h-full w-1/2 rounded-full bg-teal-700 motion-safe:animate-[cc-progress_1.4s_ease-in-out_infinite] dark:bg-teal-500" />
            </div>
            <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
              {displayMessage}
            </p>
          </div>
        ) : (
          <div className="mt-6 w-full rounded-xl border border-amber-200 bg-amber-50/90 p-4 text-center dark:border-amber-900/60 dark:bg-amber-950/40">
            <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300">
              <WifiOff className="h-4 w-4 shrink-0" />
              <span>{t.splash.stalledTitle}</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-amber-700 dark:text-amber-200/80">
              {t.splash.stalledBody}
            </p>
            <button
              type="button"
              onClick={handleRetry}
              className="mt-3 inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:bg-teal-600 dark:hover:bg-teal-500"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>{t.splash.retry}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
