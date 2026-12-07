import {useEffect, useMemo, useRef, useState} from 'react';
import {Bookmark, Search, ArrowUpRight, Maximize2, X} from 'lucide-react';
import {
  ALL_PHOTOS,
  CHAPTERS,
  type PhotoAsset,
  type SectionId,
} from '../data/newsletterData';
import {SafeImage} from './SafeImage';
import {
  getPrefersReducedMotion,
  gsap,
  MOTION_EASE,
  ScrollTrigger,
} from '../lib/motionSystem';

interface PinterestMasonryBoardProps {
  savedIds: string[];
  onToggleSave: (photoId: string) => void;
  onOpenLightbox: (photo: PhotoAsset) => void;
  onJumpToStory: (sectionId: SectionId, storyId: string) => void;
}

type FilterOption = 'all' | 'saved' | SectionId;

export function PinterestMasonryBoard({
  savedIds,
  onToggleSave,
  onOpenLightbox,
  onJumpToStory,
}: PinterestMasonryBoardProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const boardRef = useRef<HTMLElement>(null);

  const filterTabs: {id: FilterOption; label: string; count: number}[] = [
    {id: 'all', label: 'All Moments', count: ALL_PHOTOS.length},
    {
      id: 'cover-story',
      label: 'Cover Story',
      count: ALL_PHOTOS.filter((p) => p.sectionId === 'cover-story').length,
    },
    ...CHAPTERS.map((chapter) => ({
      id: chapter.id as FilterOption,
      label: `${chapter.number} ${chapter.title}`,
      count: ALL_PHOTOS.filter((p) => p.sectionId === chapter.id).length,
    })),
    {id: 'saved', label: 'Saved Keepsakes', count: savedIds.length},
  ];

  const matchingIds = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const set = new Set<string>();
    for (const photo of ALL_PHOTOS) {
      if (activeFilter === 'saved' && !savedIds.includes(photo.id)) continue;
      if (
        activeFilter !== 'all' &&
        activeFilter !== 'saved' &&
        photo.sectionId !== activeFilter
      ) {
        continue;
      }
      if (
        !q ||
        photo.caption.toLowerCase().includes(q) ||
        photo.storyTitle.toLowerCase().includes(q) ||
        photo.sectionLabel.toLowerCase().includes(q) ||
        photo.kicker.toLowerCase().includes(q)
      ) {
        set.add(photo.id);
      }
    }
    return set;
  }, [activeFilter, savedIds, searchQuery]);

  // Waterfall ScrollTrigger.batch across all visible masonry cards
  useEffect(() => {
    const board = boardRef.current;
    if (!board || getPrefersReducedMotion()) return;

    const visibleCards = Array.from(
      board.querySelectorAll<HTMLElement>('.masonry-visible-card')
    );
    if (visibleCards.length === 0) return;

    const triggers: ScrollTrigger[] = [];
    const ctx = gsap.context(() => {
      gsap.set(visibleCards, {y: 16, opacity: 0});
      triggers.push(
        ...ScrollTrigger.batch(visibleCards, {
          start: 'top 92%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.035,
              ease: MOTION_EASE.editorial,
              clearProps: 'transform',
              overwrite: 'auto',
            });
          },
        })
      );
    }, board);

    ScrollTrigger.refresh();
    return () => {
      triggers.forEach((t) => t.kill());
      ctx.revert();
    };
  }, [activeFilter, searchQuery]);

  const handleBookmarkClick = (
    photoId: string,
    buttonEl: HTMLButtonElement
  ) => {
    onToggleSave(photoId);
    if (!getPrefersReducedMotion()) {
      gsap.fromTo(
        buttonEl,
        {scale: 0.92},
        {scale: 1, duration: 0.28, ease: 'back.out(2)'}
      );
    }
  };

  return (
    <section
      ref={boardRef}
      className="max-w-[1360px] mx-auto px-6 lg:px-10 py-12 lg:py-16"
    >
      {/* Editorial Archive Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-stone-200/90">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#8A6218]">
            CURATED PHOTOGRAPHY ARCHIVE · EDITION 1
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#0F1B33]">
            Campus Moments Gallery
          </h2>
        </div>
        <p className="text-xs text-stone-500 tabular-nums">
          Showing {matchingIds.size} of {ALL_PHOTOS.length} original photographs
        </p>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 py-6 border-b border-stone-200/90">
        <div className="flex flex-wrap items-center gap-1.5">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8892D] ${
                  isActive
                    ? 'bg-[#0F1B33] text-[#FBF9F5]'
                    : 'bg-[#F2EDE4]/80 text-stone-700 hover:bg-[#E7E0D3] hover:text-[#0F1B33]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`ml-1.5 tabular-nums ${
                    isActive ? 'text-[#D4AF5A]' : 'text-stone-500'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-76 shrink-0">
          <Search
            className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by event, teacher, or grade..."
            aria-label="Filter campus photographs"
            className="w-full pl-10 pr-9 py-2 text-sm bg-white border border-stone-200 rounded-xl text-[#18181B] placeholder:text-stone-400 focus:outline-none focus:border-[#B8892D] focus:ring-1 focus:ring-[#B8892D]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear photograph filter"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-stone-400 hover:text-[#0F1B33] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Empty State */}
      {matchingIds.size === 0 && (
        <div className="py-20 text-center max-w-md mx-auto">
          <p className="font-serif text-2xl text-[#0F1B33]">
            {activeFilter === 'saved'
              ? 'No keepsakes saved yet'
              : 'No matching moments found'}
          </p>
          <p className="mt-2 text-sm text-stone-600">
            {activeFilter === 'saved'
              ? 'Tap or hover any campus photograph and choose Save to curate your personal family keepsake board.'
              : 'Try clearing your search keyword or switching to All Moments.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveFilter('all');
              setSearchQuery('');
            }}
            className="mt-6 px-5 py-2.5 text-xs font-semibold text-[#FBF9F5] bg-[#0F1B33] rounded-lg hover:bg-[#192C52] transition-colors cursor-pointer"
          >
            Show All Moments
          </button>
        </div>
      )}

      {/* Multi-Column Pinterest Masonry Flow: 1/2 col mobile, 3 col tablet, 4 col desktop */}
      <div
        className={`mt-8 columns-1 sm:columns-2 md:columns-3 xl:columns-4 gap-5 ${
          matchingIds.size === 0 ? 'hidden' : ''
        }`}
      >
        {ALL_PHOTOS.map((photo) => {
          const isMatch = matchingIds.has(photo.id);
          const isSaved = savedIds.includes(photo.id);
          return (
            <article
              key={photo.id}
              className={`${
                isMatch ? 'masonry-visible-card' : 'hidden'
              } masonry-column-item group rounded-2xl bg-white border border-stone-200/80 overflow-hidden transition-all duration-200 hover:shadow-[0_18px_40px_-16px_rgba(15,27,51,0.16)] hover:-translate-y-0.5`}
            >
              <div className="relative overflow-hidden bg-[#F2EDE4]">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(photo)}
                  aria-label={`Inspect photograph: ${photo.caption}`}
                  className="w-full block cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B8892D]"
                >
                  <SafeImage
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-auto transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </button>

                {/* Hover Gradient Scrim + Refined Photo Info */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091224]/82 via-[#091224]/15 to-[#091224]/30 opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200" />

                <div className="pointer-events-none absolute bottom-3 left-3 right-12 opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 text-left">
                  <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#D4AF5A] truncate">
                    {photo.kicker}
                  </p>
                  <p className="text-xs font-serif text-white truncate mt-0.5">
                    {photo.storyTitle}
                  </p>
                </div>

                {/* Touch-accessible on mobile (<640px), hover-revealed on desktop */}
                <button
                  type="button"
                  onClick={(e) => handleBookmarkClick(photo.id, e.currentTarget)}
                  aria-pressed={isSaved}
                  aria-label={isSaved ? 'Remove from keepsakes' : 'Save to keepsakes'}
                  className={`no-print absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer ${
                    isSaved
                      ? 'bg-[#B8892D] text-white opacity-100 shadow-sm'
                      : 'bg-[#0F1B33]/85 text-white opacity-95 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 hover:bg-[#0F1B33]'
                  }`}
                >
                  <Bookmark
                    className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{isSaved ? 'Saved' : 'Save'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenLightbox(photo)}
                  aria-label="Open fullscreen viewer"
                  className="no-print absolute bottom-3 right-3 p-2 rounded-lg bg-white/95 text-[#0F1B33] opacity-95 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-opacity duration-150 hover:bg-white cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="p-4">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase text-[#8A6218]">
                  <span className="truncate">{photo.kicker}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-stone-500 truncate">
                    {photo.sectionLabel}
                  </span>
                </div>

                <p className="mt-2 text-sm leading-snug text-[#18181B]">
                  {photo.caption}
                </p>

                <div className="mt-3 pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-stone-500 truncate">
                    {photo.storyTitle}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onJumpToStory(photo.sectionId, photo.storyId)
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F1B33] hover:text-[#B8892D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Story</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
