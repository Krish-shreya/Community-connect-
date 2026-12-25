import React, { useEffect, useMemo, useState } from 'react';
import { Languages, Loader2 } from 'lucide-react';
import { LanguageCode } from '../types/community';
import { useLanguage } from '../i18n/LanguageContext';
import {
  detectContentLanguage,
  getCachedTranslation,
  getTranslationTargetLanguage,
  translateContent,
  TranslationError,
} from '../utils/translation';

interface TranslatableTextProps {
  text: string;
  textClassName: string;
  compact?: boolean;
  controlsClassName?: string;
}

/**
 * Keeps the original user-generated text ALWAYS visible and renders a compact,
 * bidirectional Kannada <-> English translation control immediately below it.
 * Supports independent translation per post and per comment, optional alternate
 * language selection (especially helpful for mixed Kannada-English content),
 * Show Original / Show Translation toggling, caching, and safe plain-text rendering.
 * Never modifies stored Firestore records.
 */
export const TranslatableText: React.FC<TranslatableTextProps> = ({
  text,
  textClassName,
  compact = false,
  controlsClassName = '',
}) => {
  const { language, t } = useLanguage();

  const detectedLanguage = useMemo(() => detectContentLanguage(text), [text]);
  const primaryTarget = useMemo(
    () => getTranslationTargetLanguage(text, language),
    [text, language]
  );

  const [selectedTarget, setSelectedTarget] = useState<LanguageCode | null>(primaryTarget);
  const [translationsByLang, setTranslationsByLang] = useState<Partial<Record<LanguageCode, string>>>(
    {}
  );
  const [showTranslation, setShowTranslation] = useState(false);
  const [loadingTarget, setLoadingTarget] = useState<LanguageCode | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Sync default target and hydrate any cached translations when source text or Settings language changes.
  useEffect(() => {
    setSelectedTarget(primaryTarget);
    setShowTranslation(false);
    setLoadingTarget(null);
    setErrorMessage(null);
    if (!primaryTarget) {
      setTranslationsByLang({});
      return;
    }
    const cachedEn = getCachedTranslation(text, 'en');
    const cachedKn = getCachedTranslation(text, 'kn');
    const next: Partial<Record<LanguageCode, string>> = {};
    if (cachedEn) next.en = cachedEn;
    if (cachedKn) next.kn = cachedKn;
    setTranslationsByLang(next);
  }, [text, primaryTarget]);

  const activeTarget = selectedTarget ?? primaryTarget;
  const otherTarget: LanguageCode = activeTarget === 'kn' ? 'en' : 'kn';
  const activeTranslation = activeTarget ? translationsByLang[activeTarget] ?? null : null;
  const isMixed = detectedLanguage === 'mixed';

  const runTranslate = async (target: LanguageCode) => {
    if (loadingTarget) return;
    setSelectedTarget(target);
    setErrorMessage(null);

    const inState = translationsByLang[target];
    if (inState) {
      setShowTranslation(true);
      return;
    }

    const cached = getCachedTranslation(text, target);
    if (cached) {
      setTranslationsByLang((prev) => ({ ...prev, [target]: cached }));
      setShowTranslation(true);
      return;
    }

    setLoadingTarget(target);
    try {
      const sourceParam: 'en' | 'kn' | 'auto' =
        detectedLanguage === 'kn' || detectedLanguage === 'en' ? detectedLanguage : 'auto';
      const result = await translateContent(text, target, sourceParam);
      setTranslationsByLang((prev) => ({ ...prev, [target]: result }));
      setShowTranslation(true);
    } catch (err) {
      if (err instanceof TranslationError) {
        if (err.code === 'NOT_CONFIGURED') {
          setErrorMessage(t.translate.errorUnavailable);
        } else if (err.code === 'RATE_LIMITED' || err.code === 'QUOTA_EXCEEDED') {
          setErrorMessage(t.translate.errorRateLimited);
        } else {
          setErrorMessage(t.translate.errorGeneric);
        }
      } else {
        setErrorMessage(t.translate.errorGeneric);
      }
    } finally {
      setLoadingTarget(null);
    }
  };

  const handleToggleOriginal = () => {
    setShowTranslation(false);
    setErrorMessage(null);
  };

  const getTranslateActionLabel = (target: LanguageCode): string => {
    // Keep the action intuitive in the target language itself:
    // English post -> ಕನ್ನಡಕ್ಕೆ ಅನುವಾದಿಸಿ, Kannada post -> Translate to English
    return target === 'kn' ? 'ಕನ್ನಡಕ್ಕೆ ಅನುವಾದಿಸಿ' : 'Translate to English';
  };

  const getTranslatedHeading = (target: LanguageCode): string =>
    target === 'kn' ? t.translate.translatedToKn : t.translate.translatedToEn;

  const getShortLangLabel = (target: LanguageCode): string =>
    target === 'kn' ? 'ಕನ್ನಡ' : 'English';

  const buttonSizeClass = compact
    ? 'text-[11px] gap-1 py-0.5'
    : 'text-xs gap-1.5 py-0.5';
  const iconSizeClass = compact ? 'h-3 w-3' : 'h-3.5 w-3.5';

  return (
    <div>
      {/* Original user-generated content ALWAYS remains visible */}
      <p className={textClassName}>{text}</p>

      {/* Translated content rendered directly BELOW the original text */}
      {showTranslation && activeTranslation && activeTarget && (
        <div
          className={`rounded-r-lg border-l-2 border-teal-500 bg-teal-50/55 dark:border-teal-400 dark:bg-teal-950/30 ${
            compact ? 'mt-1.5 px-2.5 py-1.5' : 'mt-2 px-3 py-2'
          }`}
        >
          <div
            className={`flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 ${
              compact ? 'text-[10px]' : 'text-[11px]'
            } font-medium text-teal-800 dark:text-teal-300`}
          >
            <span className="inline-flex items-center gap-1">
              <Languages className="h-3 w-3 shrink-0" />
              <span>{getTranslatedHeading(activeTarget)}</span>
            </span>

            <div className="inline-flex flex-wrap items-center gap-x-2">
              {isMixed && (
                <button
                  type="button"
                  disabled={Boolean(loadingTarget)}
                  onClick={() => void runTranslate(otherTarget)}
                  className="text-slate-600 hover:text-teal-800 hover:underline disabled:opacity-50 dark:text-slate-300 dark:hover:text-teal-300"
                >
                  {getShortLangLabel(otherTarget)}
                </button>
              )}
              <button
                type="button"
                onClick={handleToggleOriginal}
                className="font-semibold text-teal-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:text-teal-400"
              >
                {t.translate.showOriginal}
              </button>
            </div>
          </div>

          <p
            lang={activeTarget}
            className={`whitespace-pre-line text-slate-800 dark:text-slate-100 ${
              compact ? 'mt-1 text-xs leading-relaxed sm:text-[13px]' : 'mt-1 text-[14px] leading-relaxed'
            }`}
          >
            {activeTranslation}
          </p>
        </div>
      )}

      {/* Compact, clearly visible translation control below original content */}
      {primaryTarget && activeTarget && (!showTranslation || loadingTarget || errorMessage) && (
        <div
          className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 ${
            compact ? 'mt-1' : 'mt-1.5'
          } ${controlsClassName}`}
        >
          {loadingTarget ? (
            <span
              role="status"
              aria-live="polite"
              className={`inline-flex items-center font-medium text-slate-500 dark:text-slate-400 ${buttonSizeClass}`}
            >
              <Loader2
                className={`${iconSizeClass} shrink-0 animate-spin text-teal-600 dark:text-teal-400`}
              />
              <span>{t.translate.translating}</span>
            </span>
          ) : (
            !showTranslation && (
              <>
                <button
                  type="button"
                  onClick={() => void runTranslate(activeTarget)}
                  className={`inline-flex items-center font-medium text-teal-700 transition-colors hover:text-teal-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:text-teal-400 dark:hover:text-teal-300 ${buttonSizeClass}`}
                >
                  <Languages className={`${iconSizeClass} shrink-0`} />
                  <span>
                    {activeTranslation
                      ? t.translate.showTranslation
                      : getTranslateActionLabel(activeTarget)}
                  </span>
                </button>

                {isMixed && (
                  <button
                    type="button"
                    onClick={() => void runTranslate(otherTarget)}
                    className={`inline-flex items-center font-medium text-slate-500 transition-colors hover:text-teal-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:text-slate-400 dark:hover:text-teal-300 ${buttonSizeClass}`}
                  >
                    <span>{getTranslateActionLabel(otherTarget)}</span>
                  </button>
                )}
              </>
            )
          )}

          {errorMessage && !loadingTarget && (
            <span
              role="alert"
              className={`inline-flex flex-wrap items-center gap-x-1.5 text-rose-600 dark:text-rose-400 ${
                compact ? 'text-[11px]' : 'text-xs'
              }`}
            >
              <span>{errorMessage}</span>
              <button
                type="button"
                onClick={() => void runTranslate(activeTarget)}
                className="font-medium underline hover:text-rose-700 dark:hover:text-rose-300"
              >
                {t.translate.retry}
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
};
