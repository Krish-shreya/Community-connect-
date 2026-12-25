import React, { useState } from 'react';
import { AlertCircle, Ban, Clock, MapPin, ShieldCheck, XCircle } from 'lucide-react';
import { useNeighbourhood } from '../context/NeighbourhoodContext';
import { useLanguage } from '../i18n/LanguageContext';
import { formatText } from '../i18n/translations';

export const MembershipGate: React.FC = () => {
  const {
    localities,
    activeLocality,
    switchLocality,
    activeMembershipStatus,
    activeMembershipRecord,
    user,
    isSuspended,
    requestLocalityVerification,
  } = useNeighbourhood();
  const { t } = useLanguage();

  const [streetBlock, setStreetBlock] = useState(
    activeMembershipRecord?.streetBlock || user.streetBlock || ''
  );
  const [note, setNote] = useState(activeMembershipRecord?.verificationNote || '');
  const [submitting, setSubmitting] = useState(false);

  if (isSuspended) {
    return (
      <div className="px-4 py-10 sm:px-6">
        <div className="rounded-2xl border border-red-200 bg-red-50/70 p-6 dark:border-red-900/60 dark:bg-red-950/30">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300">
              <Ban className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-red-900 dark:text-red-200">
                {t.membership.suspendedTitle}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-red-800 dark:text-red-300">
                {t.membership.suspendedParticipationBody}
              </p>
              {user.suspensionReason && (
                <p className="mt-2.5 rounded-lg border border-red-200 bg-white px-3 py-2 text-xs text-red-800 dark:border-red-900/60 dark:bg-slate-950 dark:text-red-300">
                  <span className="font-semibold">{t.membership.adminJustificationPrefix}</span>{' '}
                  {user.suspensionReason}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeLocality.id || activeLocality.id === 'unassigned' || !streetBlock.trim()) return;
    setSubmitting(true);
    try {
      await requestLocalityVerification({
        localityId: activeLocality.id,
        streetBlock: streetBlock.trim(),
        verificationNote: note.trim() || undefined,
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (localities.length === 0) {
    return (
      <div className="px-5 py-14 text-center">
        <AlertCircle className="mx-auto h-9 w-9 text-amber-600 dark:text-amber-400" />
        <h2 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
          {t.membership.uninitializedTitle}
        </h2>
        <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600 dark:text-slate-400">
          {t.membership.uninitializedBody}
        </p>
      </div>
    );
  }

  const isPending = activeMembershipStatus === 'pending';
  const isRejected = activeMembershipStatus === 'rejected';

  return (
    <div className="px-4 py-8 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
          <div className="flex items-start gap-3">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                isPending
                  ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                  : isRejected
                    ? 'bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-300'
                    : 'bg-teal-50 text-teal-700 dark:bg-teal-950/50 dark:text-teal-300'
              }`}
            >
              {isPending ? (
                <Clock className="h-5 w-5" />
              ) : isRejected ? (
                <XCircle className="h-5 w-5" />
              ) : (
                <ShieldCheck className="h-5 w-5" />
              )}
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                {isPending
                  ? formatText(t.membership.pendingTitleForWard, { ward: activeLocality.name })
                  : isRejected
                    ? t.membership.rejectedTitle
                    : formatText(t.membership.applyTitleForWard, { ward: activeLocality.name })}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {activeLocality.wardCode} · {activeLocality.city}
              </p>
            </div>
          </div>

          <select
            aria-label={t.membership.switchLocalityAria}
            value={activeLocality.id}
            onChange={(e) => switchLocality(e.target.value)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            {localities.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name} · {loc.wardCode}
              </option>
            ))}
          </select>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {isPending
            ? t.membership.pendingDescDetailed
            : isRejected
              ? t.membership.rejectedDescDetailed
              : t.membership.applyDescDetailed}
        </p>

        {activeMembershipRecord?.verificationNote && isRejected && (
          <div className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
            <span className="font-semibold">{t.membership.reviewerNotePrefix}</span>{' '}
            {activeMembershipRecord.verificationNote}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5 border-t border-slate-100 pt-4 dark:border-slate-800">
          <div>
            <label
              htmlFor="verify-block"
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              <MapPin className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" />
              <span>{formatText(t.membership.streetBlockInWardLabel, { ward: activeLocality.name })}</span>
            </label>
            <input
              id="verify-block"
              type="text"
              required
              maxLength={120}
              value={streetBlock}
              onChange={(e) => setStreetBlock(e.target.value)}
              placeholder={t.membership.streetBlockPlaceholder}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div>
            <label
              htmlFor="verify-note"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              {t.membership.noteLabel}
            </label>
            <input
              id="verify-note"
              type="text"
              maxLength={300}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t.membership.notePlaceholder}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <button
            type="submit"
            disabled={submitting || !streetBlock.trim()}
            className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-55 dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            {submitting
              ? t.membership.submittingApplication
              : isPending
                ? t.membership.updatePendingBtn
                : isRejected
                  ? t.membership.resubmitBtn
                  : t.membership.requestVerificationBtn}
          </button>
        </form>
      </div>
    </div>
  );
};
