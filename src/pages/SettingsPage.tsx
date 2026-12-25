import React from 'react';
import { Languages, LogOut, Moon, RefreshCw, Sun } from 'lucide-react';
import { LanguageCode } from '../types/community';
import { useNeighbourhood } from '../context/NeighbourhoodContext';
import { useLanguage } from '../i18n/LanguageContext';
import { getAccountRoleLabel } from '../i18n/enumLabels';
import { isFirebaseConfigured } from '../services/firebaseConfig';

interface ToggleRowProps {
  label: string;
  description: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}

const ToggleRow: React.FC<ToggleRowProps> = ({ label, description, checked, onChange }) => (
  <div className="flex items-center justify-between gap-4 py-3.5">
    <div className="min-w-0">
      <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{label}</p>
      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{description}</p>
    </div>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
        checked ? 'bg-teal-700 dark:bg-teal-600' : 'bg-slate-300 dark:bg-slate-700'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  </div>
);

interface SettingsPageProps {
  embedded?: boolean;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ embedded = false }) => {
  const {
    settings,
    updateSettings,
    localities,
    activeLocality,
    switchLocality,
    user,
    isAdmin,
    seedWardDirectory,
    signOutAccount,
  } = useNeighbourhood();
  const { language, setLanguage, t } = useLanguage();

  const firebaseReady = isFirebaseConfigured();

  const handleLanguageChange = (next: LanguageCode) => {
    setLanguage(next);
    updateSettings({ language: next });
  };

  return (
    <div>
      {!embedded && (
        <header className="sticky top-13 z-20 border-b border-slate-200 bg-white/95 px-4 py-4 backdrop-blur-xs sm:px-5 lg:top-0 dark:border-slate-800 dark:bg-slate-950/95">
          <h1 className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {t.settings.title}
          </h1>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {t.settings.subtitle}
          </p>
        </header>
      )}

      <div className="divide-y divide-slate-200 dark:divide-slate-800">
        {/* Language */}
        <section className="px-4 py-5 sm:px-5">
          <div className="flex items-center gap-2">
            <Languages className="h-4 w-4 text-teal-700 dark:text-teal-400" />
            <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              {t.settings.languageTitle}
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {t.settings.languageDesc}
          </p>
          <div
            role="radiogroup"
            aria-label={t.settings.languageTitle}
            className="mt-3 flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="radio"
              aria-checked={language === 'en'}
              onClick={() => handleLanguageChange('en')}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                language === 'en'
                  ? 'border-teal-700 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/50 dark:text-teal-300'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <span>{t.settings.languageEnglish}</span>
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={language === 'kn'}
              onClick={() => handleLanguageChange('kn')}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                language === 'kn'
                  ? 'border-teal-700 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/50 dark:text-teal-300'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <span>{t.settings.languageKannada}</span>
            </button>
          </div>
        </section>

        {/* Appearance */}
        <section className="px-4 py-5 sm:px-5">
          <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
            {t.settings.appearanceTitle}
          </h2>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => updateSettings({ theme: 'light' })}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors ${
                settings.theme === 'light'
                  ? 'border-teal-700 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/50 dark:text-teal-300'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <Sun className="h-4 w-4" />
              <span>{t.settings.lightTheme}</span>
            </button>
            <button
              type="button"
              onClick={() => updateSettings({ theme: 'dark' })}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors ${
                settings.theme === 'dark'
                  ? 'border-teal-700 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/50 dark:text-teal-300'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <Moon className="h-4 w-4" />
              <span>{t.settings.darkTheme}</span>
            </button>
          </div>

          <div className="mt-4 border-t border-slate-100 pt-1 dark:border-slate-800">
            <ToggleRow
              label={t.settings.compactFeedLabel}
              description={t.settings.compactFeedDesc}
              checked={settings.compactFeed}
              onChange={(compactFeed) => updateSettings({ compactFeed })}
            />
          </div>
        </section>

        {/* Ward & Privacy */}
        <section className="px-4 py-5 sm:px-5">
          <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
            {t.settings.wardPrivacyTitle}
          </h2>

          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="settings-locality"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                {t.settings.assignedWardLabel}
              </label>
              {isAdmin ? (
                <select
                  id="settings-locality"
                  value={activeLocality.id}
                  onChange={(e) => switchLocality(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                >
                  {localities.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.name} · {loc.wardCode}
                    </option>
                  ))}
                </select>
              ) : (
                <div
                  id="settings-locality"
                  className="mt-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                >
                  {activeLocality.name} · {activeLocality.wardCode}
                </div>
              )}
            </div>

            <div>
              <label
                htmlFor="settings-visibility"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                {t.settings.profileVisibilityLabel}
              </label>
              {isAdmin ? (
                <select
                  id="settings-visibility"
                  value={settings.profileVisibility}
                  onChange={(e) =>
                    updateSettings({
                      profileVisibility: e.target.value as 'locality' | 'city',
                    })
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                >
                  <option value="locality">{t.settings.visibilityLocality}</option>
                  <option value="city">{t.settings.visibilityCity}</option>
                </select>
              ) : (
                <div
                  id="settings-visibility"
                  className="mt-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                >
                  {t.settings.visibilityLocality}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Notifications */}
        <section className="px-4 py-5 sm:px-5">
          <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
            {t.settings.notificationsTitle}
          </h2>
          <div className="mt-2 divide-y divide-slate-100 dark:divide-slate-800">
            <ToggleRow
              label={t.settings.criticalPushLabel}
              description={t.settings.criticalPushDesc}
              checked={settings.criticalAlertsPush}
              onChange={(criticalAlertsPush) => updateSettings({ criticalAlertsPush })}
            />
            <ToggleRow
              label={t.settings.criticalEmailLabel}
              description={t.settings.criticalEmailDesc}
              checked={settings.criticalAlertsEmail}
              onChange={(criticalAlertsEmail) => updateSettings({ criticalAlertsEmail })}
            />
            <ToggleRow
              label={t.settings.civicUpdatesLabel}
              description={t.settings.civicUpdatesDesc}
              checked={settings.civicIssueUpdates}
              onChange={(civicIssueUpdates) => updateSettings({ civicIssueUpdates })}
            />
            <ToggleRow
              label={t.settings.eventRemindersLabel}
              description={t.settings.eventRemindersDesc}
              checked={settings.eventReminders}
              onChange={(eventReminders) => updateSettings({ eventReminders })}
            />
            <ToggleRow
              label={t.settings.weeklyDigestLabel}
              description={t.settings.weeklyDigestDesc}
              checked={settings.weeklyDigest}
              onChange={(weeklyDigest) => updateSettings({ weeklyDigest })}
            />
          </div>
        </section>

        {/* Account & Firebase Sync */}
        <section className="px-4 py-5 sm:px-5">
          <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
            {t.settings.accountSyncTitle}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {t.settings.signedInAs}{' '}
            <span className="font-semibold text-slate-800 dark:text-slate-200">{user.email}</span>{' '}
            ({getAccountRoleLabel(user.accountRole, t)}).{' '}
            {firebaseReady ? t.settings.syncedWithCloud : t.settings.firebaseMissing}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => void signOutAccount()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{t.settings.signOut}</span>
            </button>

            {isAdmin && (
              <button
                type="button"
                onClick={() => void seedWardDirectory()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-3.5 py-2 text-xs font-semibold text-teal-800 transition-colors hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-300"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>{t.settings.syncDirectory}</span>
              </button>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
