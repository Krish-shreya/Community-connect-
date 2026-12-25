import React, { useEffect, useState } from 'react';
import { Eye, EyeOff, KeyRound, LogOut, MailCheck, MapPin, ShieldCheck } from 'lucide-react';
import { useNeighbourhood } from '../context/NeighbourhoodContext';
import { BrandMark } from './BrandMark';
import { SplashScreen } from './SplashScreen';
import { isBootstrapAdminEmail } from '../services/firebaseConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { formatText } from '../i18n/translations';

type LoginTab = 'google' | 'ward';

export const AuthGate: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    authReady,
    isPreviewMode,
    firebaseUser,
    profileLoaded,
    userOrNull,
    isSigningIn,
    authError,
    signInWithGoogle,
    enterWardPreview,
    signInWithPassword,
    sendPasswordReset,
    resendVerificationEmail,
    refreshVerificationStatus,
    signOutAccount,
    completeOnboarding,
    localities,
  } = useNeighbourhood();
  const { t } = useLanguage();

  const [loginTab, setLoginTab] = useState<LoginTab>('ward');
  const [useRealEmailLogin, setUseRealEmailLogin] = useState(false);
  const [wardAccessIdInput, setWardAccessIdInput] = useState('');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [previewError, setPreviewError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [resetMode, setResetMode] = useState(false);
  const [resetMessage, setResetMessage] = useState<string | null>(null);
  const [resetError, setResetError] = useState<string | null>(null);
  const [sendingReset, setSendingReset] = useState(false);

  const [verifyingEmail, setVerifyingEmail] = useState(false);
  const [verificationMsg, setVerificationMsg] = useState<string | null>(null);

  const [fullName, setFullName] = useState('');
  const [selectedLocalityId, setSelectedLocalityId] = useState('');
  const [streetBlock, setStreetBlock] = useState('');
  const [householdId, setHouseholdId] = useState('');
  const [onboardWardAccessId, setOnboardWardAccessId] = useState('');
  const [bio, setBio] = useState('');
  const [verificationNote, setVerificationNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [splashDone, setSplashDone] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (splashDone) return;
    const timer = window.setTimeout(() => setSplashDone(true), 1050);
    return () => window.clearTimeout(timer);
  }, [splashDone]);

  if (!splashDone || !authReady || (!isPreviewMode && firebaseUser && !profileLoaded)) {
    return (
      <SplashScreen
        message={t.splash.connecting}
        subtitle={t.splash.subtitle}
      />
    );
  }

  if (isPreviewMode) {
    return <>{children}</>;
  }

  if (!firebaseUser) {
    const handleWardPreviewSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      setPreviewError(null);
      if (!wardAccessIdInput.trim() || !loginPassword.trim()) {
        setPreviewError(t.auth.previewMissingError);
        return;
      }
      enterWardPreview({ wardId: wardAccessIdInput, password: loginPassword });
    };

    const handlePasswordSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setResetError(null);
      setResetMessage(null);
      await signInWithPassword({
        email: loginEmail,
        password: loginPassword,
        wardAccessId: wardAccessIdInput,
      });
    };

    const handleResetSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setResetError(null);
      setResetMessage(null);
      setSendingReset(true);
      try {
        await sendPasswordReset(loginEmail);
        setResetMessage(t.auth.resetSentMsg);
      } catch (err) {
        setResetError(err instanceof Error ? err.message : t.auth.unableSendReset);
      } finally {
        setSendingReset(false);
      }
    };

    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <BrandMark className="h-10 w-10 shrink-0" animated />
            <div>
              <h1 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                {t.common.brandName}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.common.platformSubtitle}
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {t.auth.signInSubtitle}
          </p>

          {/* Sign-In Method Switcher: Ward ID & Password alongside preserved Google Sign-In */}
          <div
            role="tablist"
            aria-label={t.auth.signInMethodsAria}
            className="mt-5 grid grid-cols-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-950"
          >
            <button
              role="tab"
              type="button"
              aria-selected={loginTab === 'ward'}
              onClick={() => {
                setLoginTab('ward');
                setPreviewError(null);
                setResetError(null);
                setResetMessage(null);
              }}
              className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                loginTab === 'ward'
                  ? 'bg-white text-teal-800 shadow-xs dark:bg-slate-800 dark:text-teal-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {t.auth.tabWardIdPassword}
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={loginTab === 'google'}
              onClick={() => {
                setLoginTab('google');
                setResetMode(false);
                setPreviewError(null);
                setResetError(null);
                setResetMessage(null);
              }}
              className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                loginTab === 'google'
                  ? 'bg-white text-teal-800 shadow-xs dark:bg-slate-800 dark:text-teal-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {t.auth.tabGoogleSignIn}
            </button>
          </div>

          {loginTab === 'google' ? (
            <div className="mt-4">
              <ul className="space-y-2.5 border-y border-slate-100 py-4 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-teal-700 dark:text-teal-400" />
                  <span>{t.auth.feature1}</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-teal-700 dark:text-teal-400" />
                  <span>{t.auth.feature2}</span>
                </li>
              </ul>

              {authError && (
                <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
                  {authError}
                </p>
              )}

              <button
                type="button"
                disabled={isSigningIn}
                onClick={() => void signInWithGoogle()}
                className="mt-5 flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:bg-teal-600 dark:hover:bg-teal-500"
              >
                <span>{isSigningIn ? t.auth.connectingGoogle : t.auth.continueGoogle}</span>
              </button>
            </div>
          ) : resetMode ? (
            <form onSubmit={(e) => void handleResetSubmit(e)} className="mt-4 space-y-3.5">
              <div>
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {t.auth.resetTitle}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {t.auth.resetSubtitle}
                </p>
              </div>
              <div>
                <label
                  htmlFor="reset-email"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {t.auth.resetEmailLabel}
                </label>
                <input
                  id="reset-email"
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder={t.auth.emailPlaceholder}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              {resetError && (
                <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
                  {resetError}
                </p>
              )}
              {resetMessage && (
                <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
                  {resetMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={sendingReset}
                className="flex min-h-[42px] w-full items-center justify-center rounded-xl bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-60 dark:bg-teal-600 dark:hover:bg-teal-500"
              >
                {sendingReset ? t.auth.sendingReset : t.auth.sendResetBtn}
              </button>
              <button
                type="button"
                onClick={() => {
                  setResetMode(false);
                  setResetError(null);
                  setResetMessage(null);
                }}
                className="w-full text-center text-xs font-medium text-teal-700 hover:underline dark:text-teal-400"
              >
                {t.auth.backToSignIn}
              </button>
            </form>
          ) : !useRealEmailLogin ? (
            <form onSubmit={handleWardPreviewSubmit} className="mt-4 space-y-3.5">
              <div>
                <label
                  htmlFor="preview-ward-id"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {t.auth.wardIdLabel}
                </label>
                <input
                  id="preview-ward-id"
                  type="text"
                  required
                  maxLength={60}
                  value={wardAccessIdInput}
                  onChange={(e) => setWardAccessIdInput(e.target.value)}
                  placeholder={t.auth.wardIdPlaceholder}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div>
                <label
                  htmlFor="preview-password"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {t.auth.passwordLabel}
                </label>
                <div className="relative mt-1">
                  <input
                    id="preview-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder={t.auth.previewPasswordPlaceholder}
                    className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-10 pl-3 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? t.auth.hidePassword : t.auth.showPassword}
                    className="absolute inset-y-0 right-2 flex items-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {previewError && (
                <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
                  {previewError}
                </p>
              )}

              <button
                type="submit"
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:bg-teal-600 dark:hover:bg-teal-500"
              >
                <KeyRound className="h-4 w-4" />
                <span>{t.auth.enterWardBtn}</span>
              </button>

              <p className="rounded-lg bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slate-500 dark:bg-slate-950 dark:text-slate-400">
                {t.auth.previewModeHintPrefix}{' '}
                <button
                  type="button"
                  onClick={() => setLoginTab('google')}
                  className="font-semibold text-teal-700 hover:underline dark:text-teal-400"
                >
                  {t.auth.tabGoogleSignIn}
                </button>{' '}
                {t.auth.previewModeHintOr}{' '}
                <button
                  type="button"
                  onClick={() => setUseRealEmailLogin(true)}
                  className="font-semibold text-teal-700 hover:underline dark:text-teal-400"
                >
                  {t.auth.registeredEmailLink}
                </button>
                .
              </p>
            </form>
          ) : (
            <form onSubmit={(e) => void handlePasswordSubmit(e)} className="mt-4 space-y-3.5">
              <div>
                <label
                  htmlFor="login-ward-id"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {t.auth.wardIdLabel}{' '}
                  <span className="font-normal text-slate-400">{t.auth.optionalCheck}</span>
                </label>
                <input
                  id="login-ward-id"
                  type="text"
                  maxLength={60}
                  value={wardAccessIdInput}
                  onChange={(e) => setWardAccessIdInput(e.target.value)}
                  placeholder="e.g. BLR-W153-JAY"
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div>
                <label
                  htmlFor="login-email"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {t.auth.accountEmailLabel}
                </label>
                <input
                  id="login-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder={t.auth.emailPlaceholder}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="login-password"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {t.auth.passwordLabel}
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setResetMode(true);
                      setResetError(null);
                      setResetMessage(null);
                    }}
                    className="text-xs font-medium text-teal-700 hover:underline dark:text-teal-400"
                  >
                    {t.auth.forgotPassword}
                  </button>
                </div>
                <div className="relative mt-1">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder={t.auth.passwordPlaceholder}
                    className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-10 pl-3 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? t.auth.hidePassword : t.auth.showPassword}
                    className="absolute inset-y-0 right-2 flex items-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {authError && (
                <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
                  {authError}
                </p>
              )}

              <button
                type="submit"
                disabled={isSigningIn}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:bg-teal-600 dark:hover:bg-teal-500"
              >
                <KeyRound className="h-4 w-4" />
                <span>{isSigningIn ? t.auth.signingIn : t.auth.signInBtn}</span>
              </button>

              <p className="text-center text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                <button
                  type="button"
                  onClick={() => setUseRealEmailLogin(false)}
                  className="font-semibold text-teal-700 hover:underline dark:text-teal-400"
                >
                  {t.auth.backToWardPreview}
                </button>{' '}
                {t.auth.previewModeHintOr}{' '}
                <button
                  type="button"
                  onClick={() => setLoginTab('google')}
                  className="font-semibold text-teal-700 hover:underline dark:text-teal-400"
                >
                  {t.auth.tabGoogleSignIn}
                </button>
                .
              </p>
            </form>
          )}

          <p className="mt-5 border-t border-slate-100 pt-3.5 text-center text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
            {t.common.disclaimer}
          </p>
        </div>
      </div>
    );
  }

  if (!firebaseUser.emailVerified) {
    const handleResend = async () => {
      setVerifyingEmail(true);
      setVerificationMsg(null);
      try {
        await resendVerificationEmail();
        setVerificationMsg(t.auth.resentSuccess);
      } catch (err) {
        setVerificationMsg(err instanceof Error ? err.message : t.auth.unableSendVerify);
      } finally {
        setVerifyingEmail(false);
      }
    };

    const handleRefresh = async () => {
      setVerifyingEmail(true);
      setVerificationMsg(null);
      try {
        const verified = await refreshVerificationStatus();
        if (!verified) {
          setVerificationMsg(t.auth.stillUnverified);
        }
      } finally {
        setVerifyingEmail(false);
      }
    };

    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-400">
            <MailCheck className="h-6 w-6" />
          </div>
          <h1 className="font-display mt-4 text-lg font-bold text-slate-900 dark:text-slate-100">
            {t.auth.verifyTitle}
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {t.auth.verifyEmailPrefix}{' '}
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {firebaseUser.email}
            </span>
            {t.auth.verifyEmailSuffix ? ` ${t.auth.verifyEmailSuffix}` : ''}
          </p>

          {verificationMsg && (
            <p className="mt-4 rounded-lg border border-teal-200 bg-teal-50 px-3 py-2 text-xs text-teal-800 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-300">
              {verificationMsg}
            </p>
          )}

          <div className="mt-5 space-y-2.5">
            <button
              type="button"
              disabled={verifyingEmail}
              onClick={() => void handleRefresh()}
              className="flex min-h-[42px] w-full items-center justify-center rounded-xl bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-60 dark:bg-teal-600"
            >
              {verifyingEmail ? t.auth.checkingVerified : t.auth.verifiedContinueBtn}
            </button>
            <button
              type="button"
              disabled={verifyingEmail}
              onClick={() => void handleResend()}
              className="flex min-h-[40px] w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
            >
              {t.auth.resendVerify}
            </button>
            <button
              type="button"
              onClick={() => void signOutAccount()}
              className="w-full py-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            >
              {t.common.signOut}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!userOrNull) {
    const defaultName = fullName || firebaseUser.displayName || '';
    const effectiveLocalityId = selectedLocalityId || localities[0]?.id || '';
    const isBootstrapAdmin = isBootstrapAdminEmail(firebaseUser.email);

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setFormError(null);
      const trimmedName = (fullName || firebaseUser.displayName || '').trim();
      if (!trimmedName) {
        setFormError(t.auth.nameRequiredError);
        return;
      }
      if (localities.length > 0 && !effectiveLocalityId) {
        setFormError(t.auth.wardRequiredError);
        return;
      }
      if (!streetBlock.trim()) {
        setFormError(t.auth.streetRequiredError);
        return;
      }

      setSubmitting(true);
      try {
        await completeOnboarding({
          fullName: trimmedName,
          email: firebaseUser.email || '',
          profileImage: firebaseUser.photoURL || undefined,
          localityId: effectiveLocalityId,
          streetBlock: streetBlock.trim(),
          bio: bio.trim(),
          interests: [],
          verificationNote: verificationNote.trim() || undefined,
          wardAccessId: onboardWardAccessId.trim() || undefined,
          householdId: householdId.trim() || undefined,
        });
      } catch (err) {
        setFormError(err instanceof Error ? err.message : t.auth.saveProfileError);
      } finally {
        setSubmitting(false);
      }
    };

    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <BrandMark className="h-9 w-9 shrink-0" />
              <div>
                <h1 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  {t.auth.onboardingTitle}
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {formatText(t.auth.signedInAsEmail, { email: firebaseUser.email || '' })}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => void signOutAccount()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{t.common.signOut}</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="onboard-name"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                {t.auth.fullNameLabel}
              </label>
              <input
                id="onboard-name"
                type="text"
                required
                maxLength={100}
                value={defaultName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={t.auth.fullNamePlaceholder}
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label
                htmlFor="onboard-locality"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                {t.auth.wardLabel}
              </label>
              {localities.length > 0 ? (
                <select
                  id="onboard-locality"
                  value={effectiveLocalityId}
                  onChange={(e) => setSelectedLocalityId(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  {localities.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.name} · {loc.wardCode} ({loc.city})
                    </option>
                  ))}
                </select>
              ) : (
                <p className="mt-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300">
                  {t.auth.wardsNotInitialized}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="onboard-household"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {t.auth.householdIdLabel}{' '}
                  <span className="font-normal text-slate-400">({t.common.optional})</span>
                </label>
                <input
                  id="onboard-household"
                  type="text"
                  maxLength={40}
                  value={householdId}
                  onChange={(e) => setHouseholdId(e.target.value)}
                  placeholder="e.g. JAY-H104"
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
              <div>
                <label
                  htmlFor="onboard-ward-access"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {t.auth.wardAccessIdLabel}
                </label>
                <input
                  id="onboard-ward-access"
                  type="text"
                  maxLength={60}
                  value={onboardWardAccessId}
                  onChange={(e) => setOnboardWardAccessId(e.target.value)}
                  placeholder={t.auth.wardAccessIdPlaceholder}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="onboard-block"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                {t.auth.streetBlockLabel}
              </label>
              <input
                id="onboard-block"
                type="text"
                required
                maxLength={120}
                value={streetBlock}
                onChange={(e) => setStreetBlock(e.target.value)}
                placeholder={t.auth.streetBlockPlaceholder}
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            {!isBootstrapAdmin && (
              <div>
                <label
                  htmlFor="onboard-note"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {t.auth.verificationNoteLabel}
                </label>
                <input
                  id="onboard-note"
                  type="text"
                  maxLength={300}
                  value={verificationNote}
                  onChange={(e) => setVerificationNote(e.target.value)}
                  placeholder={t.auth.verificationNotePlaceholder}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="onboard-bio"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                {t.auth.bioOptionalLabel}
              </label>
              <textarea
                id="onboard-bio"
                rows={2}
                maxLength={400}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder={t.auth.bioPlaceholder}
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            {!isBootstrapAdmin && (
              <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-600 dark:bg-slate-950 dark:text-slate-400">
                {t.auth.onboardingReviewHint}
              </p>
            )}

            {formError && (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
                {formError}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting || localities.length === 0}
              className="flex min-h-[42px] w-full items-center justify-center rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-55 dark:bg-teal-600 dark:hover:bg-teal-500"
            >
              {submitting
                ? t.auth.savingProfile
                : isBootstrapAdmin
                  ? t.auth.enterAdminConsoleBtn
                  : t.auth.createProfileRequestBtn}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
