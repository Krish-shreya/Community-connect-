import React, { useEffect, useRef, useState } from 'react';
import { Flag, ImagePlus, Lock, MapPin, X } from 'lucide-react';
import { PostCategory } from '../types/community';
import { useNeighbourhood } from '../context/NeighbourhoodContext';
import { useLanguage } from '../i18n/LanguageContext';
import { getPostCategoryLabel } from '../i18n/enumLabels';
import { uploadCommunityImage } from '../services/firestoreService';
import { Avatar } from './Avatar';
import { ResilientImage } from './ResilientImage';

const ALL_CATEGORIES: PostCategory[] = [
  PostCategory.CommunityUpdate,
  PostCategory.Discussion,
  PostCategory.OfficialAnnouncement,
  PostCategory.CriticalAlert,
];

const MAX_CHARS = 600;

export const PostComposer: React.FC = () => {
  const {
    user,
    isAuthority,
    activeLocality,
    createPost,
    composerOpenRequest,
    setIssueModalOpen,
    showToast,
  } = useNeighbourhood();
  const { t, format } = useLanguage();
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<PostCategory>(PostCategory.CommunityUpdate);
  const [locationTag, setLocationTag] = useState('');
  const [showLocationInput, setShowLocationInput] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | undefined>(undefined);
  const [imageAlt, setImageAlt] = useState<string>('');
  const [uploadingImage, setUploadingImage] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (composerOpenRequest > 0) {
      textareaRef.current?.focus();
    }
  }, [composerOpenRequest]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    try {
      const uploadedUrl = await uploadCommunityImage(user.id, file);
      setImageUrl(uploadedUrl);
      setImageAlt(file.name);
      showToast(t.composer.photoUploaded);
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.composer.uploadFailed);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || uploadingImage || submitting) return;
    setSubmitting(true);
    try {
      await createPost({
        category,
        content,
        locationTag: locationTag.trim() || undefined,
        imageUrl,
        imageAlt: imageAlt || undefined,
        topicTags: [],
      });
      setContent('');
      setLocationTag('');
      setShowLocationInput(false);
      setImageUrl(undefined);
      setImageAlt('');
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } finally {
      setSubmitting(false);
    }
  };

  const remaining = MAX_CHARS - content.length;

  return (
    <form
      onSubmit={handleSubmit}
      className="border-b border-slate-200 bg-white px-4 py-4 sm:px-5 dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="flex items-start gap-3">
        <Avatar name={user.name} src={user.avatarUrl} size="md" />

        <div className="min-w-0 flex-1">
          <div className="mb-2 flex items-center gap-1 overflow-x-auto rounded-lg bg-slate-100 p-1 dark:bg-slate-900">
            {ALL_CATEGORIES.map((cat) => {
              const restricted =
                !isAuthority &&
                (cat === PostCategory.OfficialAnnouncement || cat === PostCategory.CriticalAlert);
              const active = category === cat;
              const label = getPostCategoryLabel(cat, t);
              return (
                <button
                  key={cat}
                  type="button"
                  disabled={restricted}
                  title={restricted ? t.composer.restrictedTitle : label}
                  onClick={() => setCategory(cat)}
                  className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    restricted
                      ? 'cursor-not-allowed text-slate-400 opacity-65 dark:text-slate-600'
                      : active
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {restricted && <Lock className="h-3 w-3 shrink-0" />}
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <textarea
            ref={textareaRef}
            rows={3}
            maxLength={MAX_CHARS}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={format(t.composer.placeholder, { ward: activeLocality.name })}
            aria-label={t.composer.ariaLabel}
            className="w-full resize-none border-0 bg-transparent py-1 text-[15px] leading-relaxed text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100 dark:placeholder:text-slate-500"
          />

          {showLocationInput && (
            <div className="mt-2 flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-teal-700 dark:text-teal-400" />
              <input
                type="text"
                maxLength={120}
                value={locationTag}
                onChange={(e) => setLocationTag(e.target.value)}
                placeholder={t.composer.locationPlaceholder}
                className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              />
              <button
                type="button"
                onClick={() => {
                  setShowLocationInput(false);
                  setLocationTag('');
                }}
                aria-label={t.composer.removeLocationAria}
                className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {imageUrl && (
            <div className="relative mt-2.5 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
              <ResilientImage
                src={imageUrl}
                alt={imageAlt || t.composer.photo}
                className="max-h-56 w-full object-cover"
              />
              <button
                type="button"
                onClick={() => {
                  setImageUrl(undefined);
                  setImageAlt('');
                  if (fileInputRef.current) fileInputRef.current.value = '';
                }}
                aria-label={t.composer.removeImageAria}
                className="absolute top-2 right-2 rounded-full bg-slate-900/75 p-1.5 text-white transition-colors hover:bg-slate-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-0.5">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => void handleFileChange(e)}
                className="hidden"
                aria-label={t.composer.attachPhotoAria}
              />
              <button
                type="button"
                disabled={uploadingImage}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-teal-700 disabled:opacity-50 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-teal-400"
              >
                <ImagePlus className="h-4 w-4 shrink-0" />
                <span>{uploadingImage ? t.composer.uploadingPhoto : t.composer.photo}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowLocationInput((v) => !v)}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  showLocationInput
                    ? 'bg-teal-50 text-teal-700 dark:bg-teal-950/50 dark:text-teal-400'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-teal-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-teal-400'
                }`}
              >
                <MapPin className="h-4 w-4 shrink-0" />
                <span>{t.composer.location}</span>
              </button>

              <button
                type="button"
                onClick={() => setIssueModalOpen(true)}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-teal-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-teal-400"
              >
                <Flag className="h-4 w-4 shrink-0" />
                <span className="hidden sm:inline">{t.composer.reportIssue}</span>
              </button>
            </div>

            <div className="flex items-center gap-3">
              <span
                className={`font-mono-tabular text-xs ${
                  remaining < 40
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {remaining}
              </span>
              <button
                type="submit"
                disabled={!content.trim() || uploadingImage || submitting}
                className="shrink-0 whitespace-nowrap rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:bg-teal-600 dark:hover:bg-teal-500"
              >
                {submitting ? t.composer.posting : t.composer.post}
              </button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};
