import {useEffect, useRef} from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  ArrowUpRight,
} from 'lucide-react';
import {
  ALL_PHOTOS,
  ALL_STORIES,
  EDITION_META,
  type PhotoAsset,
  type SectionId,
} from '../data/newsletterData';
import {SafeImage} from './SafeImage';
import {getPrefersReducedMotion, gsap} from '../lib/motionSystem';

export type LightboxTarget =
  | {type: 'photo'; photo: PhotoAsset}
  | {type: 'cover'};

interface LightboxModalProps {
  target: LightboxTarget | null;
  savedIds: string[];
  onClose: () => void;
  onSelectPhoto: (photo: PhotoAsset) => void;
  onToggleSave: (photoId: string) => void;
  onJumpToStory: (sectionId: SectionId, storyId: string) => void;
}

export function LightboxModal({
  target,
  savedIds,
  onClose,
  onSelectPhoto,
  onToggleSave,
  onJumpToStory,
}: LightboxModalProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);

  const currentIndex =
    target?.type === 'photo'
      ? ALL_PHOTOS.findIndex((p) => p.id === target.photo.id)
      : -1;

  useEffect(() => {
    if (!target) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && target.type === 'photo') {
        const nextIdx = (currentIndex + 1) % ALL_PHOTOS.length;
        onSelectPhoto(ALL_PHOTOS[nextIdx]);
      } else if (e.key === 'ArrowLeft' && target.type === 'photo') {
        const prevIdx =
          (currentIndex - 1 + ALL_PHOTOS.length) % ALL_PHOTOS.length;
        onSelectPhoto(ALL_PHOTOS[prevIdx]);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [target, currentIndex, onClose, onSelectPhoto]);

  // Entrance transition when Lightbox opens
  useEffect(() => {
    if (!target || getPrefersReducedMotion() || !cardRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(cardRef.current, {
        opacity: 0,
        y: 12,
        scale: 0.985,
        duration: 0.28,
        ease: 'power2.out',
      });
    }, cardRef);
    return () => ctx.revert();
  }, [Boolean(target)]);

  // Gentle cross-fade transition between images
  const targetKey = target?.type === 'cover' ? 'cover' : target?.photo.id;
  useEffect(() => {
    if (!targetKey || getPrefersReducedMotion() || !mediaWrapRef.current) return;
    const img = mediaWrapRef.current.querySelector('img');
    if (!img) return;
    const tween = gsap.fromTo(
      img,
      {opacity: 0.35, scale: 0.99},
      {opacity: 1, scale: 1, duration: 0.3, ease: 'power2.out'}
    );
    return () => {
      tween.kill();
    };
  }, [targetKey]);

  if (!target) return null;

  const isCover = target.type === 'cover';
  const photo = target.type === 'photo' ? target.photo : null;
  const story = photo
    ? ALL_STORIES.find((s) => s.id === photo.storyId)
    : undefined;
  const isSaved = photo ? savedIds.includes(photo.id) : false;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isCover ? 'Front Cover Viewer' : photo?.storyTitle}
      className="no-print fixed inset-0 z-50 bg-[#091224]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 lg:p-10"
      onClick={onClose}
    >
      <div
        ref={cardRef}
        className="relative w-full max-w-6xl bg-[#FBF9F5] rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close viewer"
          className="absolute top-4 right-4 z-20 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white/95 text-[#0F1B33] hover:bg-[#0F1B33] hover:text-white shadow-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8892D]"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {/* Media Frame */}
        <div
          ref={mediaWrapRef}
          className="lg:col-span-8 relative bg-[#0F1B33] flex items-center justify-center min-h-[300px] sm:min-h-[420px] lg:min-h-[600px] max-h-[60vh] lg:max-h-[90vh] overflow-hidden"
        >
          {isCover ? (
            <SafeImage
              src={EDITION_META.coverImage}
              alt="Preparatory Post Edition 1 Front Cover"
              loading="eager"
              className="w-full h-full object-contain p-4"
            />
          ) : (
            photo && (
              <SafeImage
                src={photo.src}
                alt={photo.caption}
                loading="eager"
                className="w-full h-full object-contain"
              />
            )
          )}

          {!isCover && (
            <>
              <button
                type="button"
                onClick={() => {
                  const prevIdx =
                    (currentIndex - 1 + ALL_PHOTOS.length) % ALL_PHOTOS.length;
                  onSelectPhoto(ALL_PHOTOS[prevIdx]);
                }}
                aria-label="Previous photograph"
                className="absolute left-3 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-black/55 text-white hover:bg-black/80 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  const nextIdx = (currentIndex + 1) % ALL_PHOTOS.length;
                  onSelectPhoto(ALL_PHOTOS[nextIdx]);
                }}
                aria-label="Next photograph"
                className="absolute right-3 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-black/55 text-white hover:bg-black/80 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Context Sidebar */}
        <div className="lg:col-span-4 p-6 lg:p-8 flex flex-col justify-between overflow-y-auto bg-[#FBF9F5]">
          <div className="space-y-4 pr-10 lg:pr-8">
            {isCover ? (
              <>
                <p className="text-xs font-semibold tracking-widest uppercase text-[#8A6218]">
                  Inaugural Front Cover · 2026–27
                </p>
                <h3 className="font-serif text-2xl lg:text-3xl text-[#0F1B33]">
                  Preparatory Post — Edition 1
                </h3>
                <p className="text-sm leading-relaxed text-stone-600">
                  {EDITION_META.school} · {EDITION_META.department}.{' '}
                  {EDITION_META.themeHeadline} — celebrating curiosity,
                  creativity and community across Reading Week, Star Search,
                  FIFA Fever, and Marine Science field trips.
                </p>
              </>
            ) : (
              photo && (
                <>
                  <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold tracking-widest uppercase text-[#8A6218]">
                    <span>{photo.kicker}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-stone-500">{photo.sectionLabel}</span>
                  </div>

                  <h3 className="font-serif text-2xl text-[#0F1B33]">
                    {photo.storyTitle}
                  </h3>

                  <p className="text-sm font-medium text-[#18181B] leading-relaxed">
                    {photo.caption}
                  </p>

                  {story && (
                    <p className="pt-3 border-t border-stone-200 text-sm leading-relaxed text-stone-600">
                      {story.paragraphs[0]}
                    </p>
                  )}
                </>
              )
            )}
          </div>

          {!isCover && photo && (
            <div className="pt-6 mt-6 border-t border-stone-200 space-y-3">
              <div className="flex items-center justify-between text-xs text-stone-500 tabular-nums">
                <span>
                  Photograph {currentIndex + 1} of {ALL_PHOTOS.length}
                </span>
                {story && <span>{story.grades}</span>}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onToggleSave(photo.id)}
                  className={`flex-1 min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl transition-colors cursor-pointer ${
                    isSaved
                      ? 'bg-[#B8892D] text-white'
                      : 'bg-[#F2EDE4] text-[#0F1B33] hover:bg-[#E7E0D3]'
                  }`}
                >
                  <Bookmark
                    className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{isSaved ? 'Saved Keepsake' : 'Save Keepsake'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onJumpToStory(photo.sectionId, photo.storyId);
                  }}
                  className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#FBF9F5] bg-[#0F1B33] hover:bg-[#192C52] rounded-xl transition-colors cursor-pointer"
                >
                  <span>Read Story</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
