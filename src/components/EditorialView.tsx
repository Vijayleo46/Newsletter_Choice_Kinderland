import {useEffect, useRef} from 'react';
import {Bookmark, Maximize2} from 'lucide-react';
import {
  CHAPTERS,
  COVER_STORY,
  type PhotoAsset,
  type StoryItem,
} from '../data/newsletterData';
import {SafeImage} from './SafeImage';
import {
  animateGoldRule,
  batchRevealElements,
  createEditorialSplit,
  getPrefersReducedMotion,
  gsap,
  MOTION_EASE,
  ScrollTrigger,
} from '../lib/motionSystem';

interface EditorialViewProps {
  savedIds: string[];
  onToggleSave: (photoId: string) => void;
  onOpenLightbox: (photo: PhotoAsset) => void;
}

interface PhotoTileProps {
  photo: PhotoAsset;
  isSaved: boolean;
  onToggleSave: (photoId: string) => void;
  onOpenLightbox: (photo: PhotoAsset) => void;
  aspectClass?: string;
  tileClassName?: string;
  imageClassName?: string;
  locationBadge?: string;
}

function PhotoTile({
  photo,
  isSaved,
  onToggleSave,
  onOpenLightbox,
  aspectClass,
  tileClassName = '',
  imageClassName = '',
  locationBadge,
}: PhotoTileProps) {
  const isNatural = !aspectClass;
  return (
    <figure className={`group ${tileClassName}`}>
      <div
        className={`relative rounded-2xl overflow-hidden bg-[#F2EDE4] border border-stone-200/80 shadow-[0_12px_32px_-18px_rgba(15,27,51,0.14)] ${aspectClass || ''}`}
      >
        <button
          type="button"
          onClick={() => onOpenLightbox(photo)}
          aria-label={`Inspect photograph: ${photo.caption}`}
          className={`w-full block cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B8892D] ${
            isNatural ? '' : 'h-full'
          }`}
        >
          <SafeImage
            src={photo.src}
            alt={photo.caption}
            className={`w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
              isNatural ? 'h-auto' : 'h-full object-cover object-top'
            } ${imageClassName}`}
          />
        </button>

        <button
          type="button"
          onClick={() => onToggleSave(photo.id)}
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

      <figcaption className="photo-caption mt-2.5 text-xs leading-relaxed text-stone-500">
        {locationBadge && (
          <span className="font-semibold uppercase tracking-wider text-[#8A6218] mr-1.5">
            {locationBadge} ·
          </span>
        )}
        {photo.caption}
      </figcaption>
    </figure>
  );
}

const UNCLE_JT_MEMORIES = [
  {num: '01', label: 'Handmade Welcome Card', note: 'Presented by young learners'},
  {num: '02', label: 'Crafted Paper Ball', note: 'Gift of classroom creativity'},
  {num: '03', label: 'Grades 3 & 4 Songs', note: 'Acoustic musical dedication'},
];

const DOCTORS_DAY_PANEL = [
  {
    name: 'Dr. Shyma Nambiar',
    role: 'Neurologist, Sunrise Hospital',
    topic: 'Healthy eating, exercise, sleep, hygiene & listening to heartbeats',
  },
  {
    name: 'Dr. Sruthy Mohan',
    role: 'Specialist in Fetal Medicine, Renai Medicity',
    topic: 'First aid & everyday safety awareness',
  },
  {
    name: 'Dr. Shruthy Sudhakaran',
    role: 'Paediatrician, Sunrise Hospital',
    topic: 'Healthy childhood habits & preventive healthcare',
  },
];

// Star Search stage photos (p-116, p-132) vs visual art photos
const STAR_STAGE_IDS = new Set(['p-116', 'p-132']);

function StoryGallery({
  story,
  savedIds,
  onToggleSave,
  onOpenLightbox,
}: {
  story: StoryItem;
  savedIds: string[];
  onToggleSave: (photoId: string) => void;
  onOpenLightbox: (photo: PhotoAsset) => void;
}) {
  const photos = story.photos;

  // Chapter 01: Reading Tree — staggered masonry columns preserving all faces & artwork
  if (story.id === 'reading-tree') {
    return (
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
        {photos.map((photo, idx) => (
          <div key={photo.id} className="masonry-column-item">
            <PhotoTile
              photo={photo}
              isSaved={savedIds.includes(photo.id)}
              onToggleSave={onToggleSave}
              onOpenLightbox={onOpenLightbox}
              tileClassName={`reading-photo ${
                idx === 0
                  ? 'reading-leaf-float'
                  : idx === 1
                    ? 'reading-book-circle'
                    : ''
              }`}
            />
          </div>
        ))}
      </div>
    );
  }

  // Chapter 02: Star Search — stage lift vs visual art L->R / R->L gallery masks
  if (story.id === 'star-search') {
    return (
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
        {photos.map((photo, idx) => {
          const isStage = STAR_STAGE_IDS.has(photo.id);
          return (
            <div key={photo.id} className="masonry-column-item">
              <PhotoTile
                photo={photo}
                isSaved={savedIds.includes(photo.id)}
                onToggleSave={onToggleSave}
                onOpenLightbox={onOpenLightbox}
                tileClassName={
                  isStage
                    ? 'star-stage-tile'
                    : `star-art-tile ${
                        idx % 2 === 0 ? 'mask-dir-ltr' : 'mask-dir-rtl'
                      }`
                }
              />
            </div>
          );
        })}
      </div>
    );
  }

  // Chapter 04: FIFA Kick-off — parallax turf plate + horizontal momentum duo
  if (story.id === 'fifa-kickoff') {
    const [leadPhoto, ...restPhotos] = photos;
    return (
      <div className="space-y-5">
        <PhotoTile
          photo={leadPhoto}
          isSaved={savedIds.includes(leadPhoto.id)}
          onToggleSave={onToggleSave}
          onOpenLightbox={onOpenLightbox}
          tileClassName="sports-parallax-lead sports-diag-mask"
          locationBadge="Rachel Ma’am & Sunny Sir · Turf Inauguration"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {restPhotos.map((photo) => (
            <PhotoTile
              key={photo.id}
              photo={photo}
              isSaved={savedIds.includes(photo.id)}
              onToggleSave={onToggleSave}
              onOpenLightbox={onOpenLightbox}
              aspectClass="aspect-[4/3]"
              tileClassName="sports-diag-mask"
            />
          ))}
        </div>
      </div>
    );
  }

  // Chapter 06: CMFRI — natural-aspect documentary collage + full-width closing plate
  if (story.id === 'cmfri-grade4') {
    const collagePhotos = photos.slice(0, -1);
    const closingPhoto = photos[photos.length - 1];
    return (
      <div className="space-y-10">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
          {collagePhotos.map((photo, idx) => (
            <div key={photo.id} className="masonry-column-item">
              <PhotoTile
                photo={photo}
                isSaved={savedIds.includes(photo.id)}
                onToggleSave={onToggleSave}
                onOpenLightbox={onOpenLightbox}
                tileClassName={`cmfri-doc-card ${
                  idx === 0 || idx === 1 ? 'trips-parallax-plate' : ''
                }`}
                locationBadge={idx <= 1 ? 'CMFRI Marine Museum' : 'Grade 4 Study'}
              />
            </div>
          ))}
        </div>

        {closingPhoto && (
          <div className="pt-4 border-t border-stone-200/80">
            <PhotoTile
              photo={closingPhoto}
              isSaved={savedIds.includes(closingPhoto.id)}
              onToggleSave={onToggleSave}
              onOpenLightbox={onOpenLightbox}
              tileClassName="cmfri-final-banner max-w-4xl mx-auto"
              locationBadge="Kochi Marine Excursion · Grade 4"
            />
          </div>
        )}
      </div>
    );
  }

  if (photos.length === 2) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {photos.map((photo, idx) => (
          <PhotoTile
            key={photo.id}
            photo={photo}
            isSaved={savedIds.includes(photo.id)}
            onToggleSave={onToggleSave}
            onOpenLightbox={onOpenLightbox}
            aspectClass="aspect-[4/3]"
            tileClassName={`story-photo-tile ${
              story.id === 'eye-checkup'
                ? 'eye-zoom-tile'
                : story.id === 'hindustani-music'
                  ? 'hindustani-tile'
                  : story.id === 'jerry-amaldev'
                    ? 'music-rhythm-tile'
                    : story.id === 'all-about-me'
                      ? 'wellness-stagger-tile'
                      : ''
            } ${idx % 2 === 0 ? 'tile-a' : 'tile-b'}`}
          />
        ))}
      </div>
    );
  }

  if (photos.length === 3) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {photos.map((photo) => (
          <PhotoTile
            key={photo.id}
            photo={photo}
            isSaved={savedIds.includes(photo.id)}
            onToggleSave={onToggleSave}
            onOpenLightbox={onOpenLightbox}
            aspectClass={
              photo.aspectHint === 'portrait' ? 'aspect-[4/5]' : 'aspect-[4/3]'
            }
            tileClassName={`story-photo-tile ${
              story.id === 'yoga-music-day'
                ? 'music-rhythm-tile'
                : story.id === 'fifa-fever'
                  ? 'sports-assembly-tile'
                  : story.id === 'kufos-panangad'
                    ? 'kufos-wide-mask'
                    : story.id === 'kindness-inclusion'
                      ? 'wellness-stagger-tile'
                      : ''
            }`}
            locationBadge={
              story.id === 'fifa-fever' ? 'Ms. Bindu · Grades 3–5' : undefined
            }
          />
        ))}
      </div>
    );
  }

  if (photos.length === 4) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {photos.map((photo) => (
          <PhotoTile
            key={photo.id}
            photo={photo}
            isSaved={savedIds.includes(photo.id)}
            onToggleSave={onToggleSave}
            onOpenLightbox={onOpenLightbox}
            aspectClass="aspect-[4/3]"
            tileClassName={
              story.id === 'doctors-day' ? 'doctors-mask-tile' : 'story-photo-tile'
            }
          />
        ))}
      </div>
    );
  }

  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
      {photos.map((photo) => (
        <div key={photo.id} className="masonry-column-item">
          <PhotoTile
            photo={photo}
            isSaved={savedIds.includes(photo.id)}
            onToggleSave={onToggleSave}
            onOpenLightbox={onOpenLightbox}
          />
        </div>
      ))}
    </div>
  );
}

export function EditorialView({
  savedIds,
  onToggleSave,
  onOpenLightbox,
}: EditorialViewProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (getPrefersReducedMotion()) return;
    const root = rootRef.current;
    if (!root) return;

    const splits: Array<{revert: () => void}> = [];
    const batchTriggers: ScrollTrigger[] = [];

    const ctx = gsap.context(() => {
      // ------------------------------------------------------------------
      // SECTION 02: COVER STORY — "Precious Moments with Uncle JT"
      // ------------------------------------------------------------------
      const coverEl = root.querySelector<HTMLElement>('#cover-story');
      if (coverEl) {
        const coverTitle = coverEl.querySelector<HTMLElement>('.cover-title');
        const splitTitle = createEditorialSplit(coverTitle, 'words');
        if (splitTitle) {
          splits.push(splitTitle);
          gsap.from(splitTitle.words, {
            y: 24,
            opacity: 0,
            duration: 0.78,
            stagger: 0.06,
            ease: MOTION_EASE.editorial,
            scrollTrigger: {trigger: coverEl, start: 'top 84%', once: true},
          });
        }

        animateGoldRule(coverEl.querySelector('.cover-rule'), coverEl);

        const coverParas = coverEl.querySelectorAll('.cover-para');
        if (coverParas.length > 0) {
          gsap.from(coverParas, {
            y: 16,
            opacity: 0,
            duration: 0.72,
            stagger: 0.16,
            ease: MOTION_EASE.calm,
            scrollTrigger: {trigger: coverEl, start: 'top 78%', once: true},
          });
        }

        const memoryItems = coverEl.querySelectorAll('.uncle-memory-step');
        if (memoryItems.length > 0) {
          gsap.from(memoryItems, {
            y: 12,
            opacity: 0,
            duration: 0.55,
            stagger: 0.1,
            ease: MOTION_EASE.calm,
            scrollTrigger: {trigger: memoryItems[0], start: 'top 88%', once: true},
          });
        }

        const primaryPhoto = coverEl.querySelector('.cover-photo-vertical');
        if (primaryPhoto) {
          gsap.from(primaryPhoto, {
            clipPath: 'inset(14% 0% 0% 0% round 1rem)',
            y: 22,
            opacity: 0,
            duration: 0.95,
            ease: MOTION_EASE.editorial,
            scrollTrigger: {trigger: primaryPhoto, start: 'top 86%', once: true},
          });

          gsap.to(primaryPhoto, {
            y: -16,
            ease: 'none',
            scrollTrigger: {
              trigger: coverEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          });
        }

        const secondaryPhoto = coverEl.querySelector('.cover-photo-horizontal');
        if (secondaryPhoto) {
          gsap.from(secondaryPhoto, {
            clipPath: 'inset(0% 100% 0% 0% round 1rem)',
            x: 22,
            opacity: 0,
            duration: 0.9,
            delay: 0.14,
            ease: MOTION_EASE.editorial,
            scrollTrigger: {trigger: secondaryPhoto, start: 'top 86%', once: true},
          });
        }

        const coverQuote = coverEl.querySelector('.cover-quote');
        if (coverQuote) {
          animateGoldRule(
            coverQuote.querySelector('.quote-rule-top'),
            coverQuote,
            'center center',
            0.8
          );
          animateGoldRule(
            coverQuote.querySelector('.quote-rule-bottom'),
            coverQuote,
            'center center',
            0.8
          );
          gsap.from(coverQuote.querySelector('p'), {
            opacity: 0,
            y: 14,
            duration: 0.85,
            ease: MOTION_EASE.calm,
            scrollTrigger: {trigger: coverQuote, start: 'top 88%', once: true},
          });
        }
      }

      // ------------------------------------------------------------------
      // SECTION 03 (CH 01): CAMPUS MOMENTS — Storybook Reading Tree
      // ------------------------------------------------------------------
      const campusEl = root.querySelector<HTMLElement>('#campus');
      if (campusEl) {
        const num01 = campusEl.querySelector('.chapter-num');
        if (num01) {
          gsap.from(num01, {
            y: 24,
            opacity: 0,
            duration: 0.8,
            ease: MOTION_EASE.editorial,
            scrollTrigger: {trigger: campusEl, start: 'top 85%', once: true},
          });
        }

        const readingTitle = campusEl.querySelector<HTMLElement>('.reading-title');
        const splitReading = createEditorialSplit(readingTitle, 'words');
        if (splitReading) {
          splits.push(splitReading);
          gsap.from(splitReading.words, {
            y: 18,
            opacity: 0,
            duration: 0.65,
            stagger: 0.06,
            ease: MOTION_EASE.calm,
            scrollTrigger: {trigger: readingTitle, start: 'top 86%', once: true},
          });
        }

        const readingLtr = campusEl.querySelectorAll('.reading-photo:nth-of-type(odd)');
        const readingRtl = campusEl.querySelectorAll('.reading-photo:nth-of-type(even)');
        if (readingLtr.length > 0) {
          batchTriggers.push(
            ...batchRevealElements(readingLtr, {
              clipPath: 'inset(0% 100% 0% 0% round 1rem)',
              y: 18,
              opacity: 0,
            })
          );
        }
        if (readingRtl.length > 0) {
          batchTriggers.push(
            ...batchRevealElements(readingRtl, {
              clipPath: 'inset(0% 0% 0% 100% round 1rem)',
              y: 18,
              opacity: 0,
            })
          );
        }

        const bookCircle = campusEl.querySelector('.reading-book-circle');
        if (bookCircle) {
          gsap.to(bookCircle, {
            y: -12,
            ease: 'none',
            scrollTrigger: {
              trigger: campusEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          });
        }
      }

      // ------------------------------------------------------------------
      // SECTION 04 (CH 02): ARTS & CULTURE — Music, Rhythm & Star Search
      // ------------------------------------------------------------------
      const artsEl = root.querySelector<HTMLElement>('#arts');
      if (artsEl) {
        const artsHeader = artsEl.querySelectorAll('.chapter-stagger');
        if (artsHeader.length > 0) {
          gsap.from(artsHeader, {
            y: 20,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: MOTION_EASE.editorial,
            scrollTrigger: {trigger: artsEl, start: 'top 85%', once: true},
          });
        }

        // Expressive SplitType typography on Jerry Amaldev mentorship
        const jerryHeading = artsEl.querySelector<HTMLElement>('.jerry-title');
        const splitJerry = createEditorialSplit(jerryHeading, 'words');
        if (splitJerry) {
          splits.push(splitJerry);
          gsap.from(splitJerry.words, {
            y: 20,
            opacity: 0,
            duration: 0.7,
            stagger: 0.055,
            ease: MOTION_EASE.editorial,
            scrollTrigger: {trigger: jerryHeading, start: 'top 86%', once: true},
          });
        }

        const rhythmTiles = artsEl.querySelectorAll('.music-rhythm-tile');
        if (rhythmTiles.length > 0) {
          batchTriggers.push(
            ...batchRevealElements(
              rhythmTiles,
              {y: 24, opacity: 0},
              {ease: MOTION_EASE.calm, stagger: 0.13}
            )
          );
        }

        // Animated 20 Grade 5 Singers stat
        const musicStat = artsEl.querySelector<HTMLElement>('[data-singers-count]');
        if (musicStat) {
          const tracker = {val: 0};
          gsap.to(tracker, {
            val: 20,
            duration: 1.25,
            ease: MOTION_EASE.calm,
            scrollTrigger: {trigger: musicStat, start: 'top 88%', once: true},
            onUpdate: () => {
              musicStat.textContent = String(Math.round(tracker.val));
            },
            onComplete: () => {
              musicStat.textContent = '20';
            },
          });
        }

        // Graceful legato reveal for Tansen Sir's Hindustani Music
        const hindustaniCopy = artsEl.querySelectorAll('.hindustani-copy');
        if (hindustaniCopy.length > 0) {
          gsap.from(hindustaniCopy, {
            y: 14,
            opacity: 0,
            duration: 1.05,
            stagger: 0.14,
            ease: MOTION_EASE.legato,
            scrollTrigger: {
              trigger: hindustaniCopy[0],
              start: 'top 86%',
              once: true,
            },
          });
        }
        const hindustaniTiles = artsEl.querySelectorAll('.hindustani-tile');
        if (hindustaniTiles.length > 0) {
          batchTriggers.push(
            ...batchRevealElements(
              hindustaniTiles,
              {y: 20, opacity: 0},
              {duration: 1.15, stagger: 0.18, ease: MOTION_EASE.legato}
            )
          );
        }

        // Star Search 7 events editorial sequence
        const eventItems = artsEl.querySelectorAll('.star-event-step');
        if (eventItems.length > 0) {
          gsap.from(eventItems, {
            y: 12,
            opacity: 0,
            duration: 0.5,
            stagger: 0.06,
            ease: MOTION_EASE.calm,
            scrollTrigger: {trigger: eventItems[0], start: 'top 88%', once: true},
          });
        }

        // Stage performance lift vs Visual art alternating L->R / R->L masks via ScrollTrigger.batch
        const stageTiles = artsEl.querySelectorAll('.star-stage-tile');
        if (stageTiles.length > 0) {
          batchTriggers.push(
            ...batchRevealElements(stageTiles, {
              clipPath: 'inset(14% 0% 0% 0% round 1rem)',
              y: 20,
              opacity: 0,
            })
          );
        }
        const artLtr = artsEl.querySelectorAll('.star-art-tile.mask-dir-ltr');
        const artRtl = artsEl.querySelectorAll('.star-art-tile.mask-dir-rtl');
        if (artLtr.length > 0) {
          batchTriggers.push(
            ...batchRevealElements(artLtr, {
              clipPath: 'inset(0% 100% 0% 0% round 1rem)',
              opacity: 0,
            })
          );
        }
        if (artRtl.length > 0) {
          batchTriggers.push(
            ...batchRevealElements(artRtl, {
              clipPath: 'inset(0% 0% 0% 100% round 1rem)',
              opacity: 0,
            })
          );
        }
      }

      // ------------------------------------------------------------------
      // SECTION 05 (CH 03): HEALTH & WELLBEING
      // ------------------------------------------------------------------
      const wellbeingEl = root.querySelector<HTMLElement>('#wellbeing');
      if (wellbeingEl) {
        const wbHead = wellbeingEl.querySelectorAll('.chapter-stagger');
        if (wbHead.length > 0) {
          gsap.from(wbHead, {
            y: 16,
            opacity: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: MOTION_EASE.calm,
            scrollTrigger: {trigger: wellbeingEl, start: 'top 85%', once: true},
          });
        }

        const docRows = wellbeingEl.querySelectorAll('.doctor-entry');
        if (docRows.length > 0) {
          gsap.from(docRows, {
            y: 14,
            opacity: 0,
            duration: 0.65,
            stagger: 0.12,
            ease: MOTION_EASE.calm,
            scrollTrigger: {trigger: docRows[0], start: 'top 87%', once: true},
          });
        }

        const docMasks = wellbeingEl.querySelectorAll('.doctors-mask-tile');
        if (docMasks.length > 0) {
          batchTriggers.push(
            ...batchRevealElements(
              docMasks,
              {clipPath: 'inset(10% 0% 0% 0% round 1rem)', y: 14, opacity: 0},
              {duration: 0.85, ease: MOTION_EASE.calm}
            )
          );
        }

        const wellnessTiles = wellbeingEl.querySelectorAll('.wellness-stagger-tile');
        if (wellnessTiles.length > 0) {
          batchTriggers.push(
            ...batchRevealElements(
              wellnessTiles,
              {y: 16, opacity: 0},
              {duration: 0.7, ease: MOTION_EASE.calm}
            )
          );
        }

        const eyeDate = wellbeingEl.querySelector('.eye-camp-date');
        if (eyeDate) {
          gsap.from(eyeDate, {
            opacity: 0,
            y: 10,
            letterSpacing: '0.26em',
            duration: 0.75,
            ease: MOTION_EASE.calm,
            scrollTrigger: {trigger: eyeDate, start: 'top 88%', once: true},
          });
        }

        const eyeZoomTiles = wellbeingEl.querySelectorAll('.eye-zoom-tile img');
        if (eyeZoomTiles.length > 0) {
          gsap.from(eyeZoomTiles, {
            scale: 1.07,
            opacity: 0.45,
            duration: 0.95,
            stagger: 0.12,
            ease: MOTION_EASE.calm,
            scrollTrigger: {
              trigger: eyeZoomTiles[0],
              start: 'top 88%',
              once: true,
            },
          });
        }
      }

      // ------------------------------------------------------------------
      // SECTION 06 (CH 04): SPORTS — Energetic directional momentum
      // ------------------------------------------------------------------
      const sportsEl = root.querySelector<HTMLElement>('#sports');
      if (sportsEl) {
        const spDirHead = sportsEl.querySelectorAll('.sports-dir-head');
        if (spDirHead.length > 0) {
          gsap.from(spDirHead, {
            x: -30,
            opacity: 0,
            duration: 0.68,
            stagger: 0.09,
            ease: MOTION_EASE.energetic,
            scrollTrigger: {trigger: sportsEl, start: 'top 85%', once: true},
          });
        }

        const diagMasks = sportsEl.querySelectorAll('.sports-diag-mask');
        diagMasks.forEach((tile, idx) => {
          gsap.from(tile, {
            clipPath: 'polygon(0 0, 14% 0, 0 100%, 0 100%)',
            x: idx % 2 === 0 ? -18 : 18,
            opacity: 0,
            duration: 0.8,
            delay: idx * 0.1,
            ease: MOTION_EASE.editorial,
            scrollTrigger: {trigger: tile, start: 'top 88%', once: true},
          });
        });

        const assemblyTiles = sportsEl.querySelectorAll('.sports-assembly-tile');
        if (assemblyTiles.length > 0) {
          batchTriggers.push(
            ...batchRevealElements(
              assemblyTiles,
              {x: 24, opacity: 0},
              {duration: 0.68, stagger: 0.1, ease: MOTION_EASE.energetic}
            )
          );
        }

        const leadTurf = sportsEl.querySelector('.sports-parallax-lead');
        if (leadTurf) {
          gsap.to(leadTurf, {
            y: -14,
            ease: 'none',
            scrollTrigger: {
              trigger: leadTurf,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.65,
            },
          });
        }
      }

      // ------------------------------------------------------------------
      // SECTION 07 (CH 05): PARENTS AS PARTNERS — Distinct per-feature motion
      // ------------------------------------------------------------------
      const parentsEl = root.querySelector<HTMLElement>('#parents');
      if (parentsEl) {
        const parentHeader = parentsEl.querySelectorAll('.chapter-stagger');
        if (parentHeader.length > 0) {
          gsap.from(parentHeader, {
            y: 18,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: MOTION_EASE.calm,
            scrollTrigger: {trigger: parentsEl, start: 'top 85%', once: true},
          });
        }

        const ratioEl = parentsEl.querySelector('.parents-ratio-stat');
        if (ratioEl) {
          gsap.from(ratioEl, {
            y: 16,
            opacity: 0,
            duration: 0.85,
            ease: MOTION_EASE.editorial,
            scrollTrigger: {trigger: ratioEl, start: 'top 88%', once: true},
          });
        }

        // Story 1: Ayurveda (organic botanical upward clip settle)
        const ayurvedaEl = parentsEl.querySelector('#story-ayurveda-karkidakam');
        if (ayurvedaEl) {
          gsap.from(ayurvedaEl.querySelectorAll('.parent-text-step'), {
            y: 16,
            opacity: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: MOTION_EASE.legato,
            scrollTrigger: {trigger: ayurvedaEl, start: 'top 85%', once: true},
          });
          batchTriggers.push(
            ...batchRevealElements(
              ayurvedaEl.querySelectorAll('.story-photo-tile'),
              {clipPath: 'inset(10% 0% 0% 0% round 1rem)', y: 18, opacity: 0},
              {duration: 0.85, ease: MOTION_EASE.legato}
            )
          );
        }

        // Story 2: Hindi (conversational left/right exchange)
        const hindiEl = parentsEl.querySelector('#story-befriend-hindi');
        if (hindiEl) {
          gsap.from(hindiEl.querySelectorAll('.parent-text-step'), {
            x: 18,
            opacity: 0,
            duration: 0.7,
            stagger: 0.09,
            ease: MOTION_EASE.editorial,
            scrollTrigger: {trigger: hindiEl, start: 'top 85%', once: true},
          });
          batchTriggers.push(
            ...batchRevealElements(
              hindiEl.querySelectorAll('.story-photo-tile'),
              {x: -20, opacity: 0},
              {duration: 0.75, stagger: 0.1, ease: MOTION_EASE.editorial}
            )
          );
        }

        // Story 3: Road to Respect (gentle centred empathy settle)
        const respectEl = parentsEl.querySelector('#story-road-to-respect');
        if (respectEl) {
          gsap.from(respectEl.querySelectorAll('.parent-text-step'), {
            y: 12,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: MOTION_EASE.calm,
            scrollTrigger: {trigger: respectEl, start: 'top 85%', once: true},
          });
          batchTriggers.push(
            ...batchRevealElements(
              respectEl.querySelectorAll('.story-photo-tile'),
              {scale: 0.97, opacity: 0},
              {duration: 0.85, stagger: 0.12, ease: MOTION_EASE.calm}
            )
          );
        }
      }

      // ------------------------------------------------------------------
      // SECTION 08 (CH 06): FIELD TRIPS — Documentary marine expedition
      // ------------------------------------------------------------------
      const tripsEl = root.querySelector<HTMLElement>('#trips');
      if (tripsEl) {
        const num06 = tripsEl.querySelector('.chapter-num');
        if (num06) {
          gsap.from(num06, {
            y: 26,
            opacity: 0,
            duration: 0.8,
            ease: MOTION_EASE.editorial,
            scrollTrigger: {trigger: tripsEl, start: 'top 85%', once: true},
          });
        }

        const kufosMasks = tripsEl.querySelectorAll('.kufos-wide-mask');
        if (kufosMasks.length > 0) {
          batchTriggers.push(
            ...batchRevealElements(
              kufosMasks,
              {clipPath: 'inset(0% 16% 0% 16% round 1rem)', opacity: 0},
              {duration: 0.9, stagger: 0.12}
            )
          );
        }

        const docCards = tripsEl.querySelectorAll('.cmfri-doc-card');
        if (docCards.length > 0) {
          batchTriggers.push(
            ...batchRevealElements(
              docCards,
              {y: 20, opacity: 0},
              {duration: 0.78, stagger: 0.1, ease: MOTION_EASE.calm}
            )
          );
        }

        const parallaxPlates = tripsEl.querySelectorAll('.trips-parallax-plate');
        parallaxPlates.forEach((plate) => {
          gsap.to(plate, {
            y: -12,
            ease: 'none',
            scrollTrigger: {
              trigger: plate,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.65,
            },
          });
        });

        const finalBanner = tripsEl.querySelector('.cmfri-final-banner');
        if (finalBanner) {
          gsap.from(finalBanner, {
            clipPath: 'inset(8% 0% 0% 0% round 1rem)',
            opacity: 0,
            duration: 0.95,
            ease: MOTION_EASE.editorial,
            scrollTrigger: {trigger: finalBanner, start: 'top 88%', once: true},
          });
        }
      }
    }, root);

    return () => {
      batchTriggers.forEach((st) => st.kill());
      ctx.revert();
      splits.forEach((sp) => sp.revert());
    };
  }, []);

  const coverLeadPhoto = COVER_STORY.photos[1];
  const coverSongPhoto = COVER_STORY.photos[0];

  return (
    <div
      ref={rootRef}
      className="max-w-[1360px] mx-auto px-6 lg:px-10 py-14 lg:py-20 space-y-24 lg:space-y-28"
    >
      {/* SECTION 02 — Cover Story: Precious Moments with Uncle JT */}
      <section id="cover-story" className="scroll-mt-24 space-y-12">
        <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.22em] uppercase text-stone-400 pb-4 border-b border-stone-200/80">
          <span>FOLIO 01 · LEAD FEATURE</span>
          <span className="tabular-nums">PREPARATORY POST · EDITION 1</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#8A6218]">
              <span>{COVER_STORY.kicker}</span>
              <span aria-hidden="true">·</span>
              <span className="text-stone-500">{COVER_STORY.grades}</span>
            </div>

            <h2 className="cover-title font-serif text-3xl sm:text-4xl lg:text-[2.9rem] leading-[1.06] text-[#0F1B33]">
              {COVER_STORY.title}
            </h2>

            <div className="cover-rule h-px w-14 bg-[#B8892D]" />

            <div className="space-y-4 text-base leading-[1.78] text-stone-700 max-w-prose">
              {COVER_STORY.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={`cover-para ${idx === 0 ? 'drop-cap' : ''}`}
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Individual Editorial Memories from Cover Story */}
            <ol className="pt-4 border-t border-stone-200/80 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
              {UNCLE_JT_MEMORIES.map((mem) => (
                <li
                  key={mem.num}
                  className="uncle-memory-step flex items-baseline gap-3 text-xs"
                >
                  <span className="font-serif text-sm font-medium text-[#B8892D] tabular-nums">
                    {mem.num}
                  </span>
                  <div>
                    <span className="font-semibold text-[#0F1B33]">
                      {mem.label}
                    </span>
                    <span className="text-stone-500 ml-1.5">— {mem.note}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
            <div className="sm:col-span-7">
              <PhotoTile
                photo={coverLeadPhoto}
                isSaved={savedIds.includes(coverLeadPhoto.id)}
                onToggleSave={onToggleSave}
                onOpenLightbox={onOpenLightbox}
                tileClassName="cover-photo-vertical"
                locationBadge="Founder’s Campus Visit"
              />
            </div>
            <div className="sm:col-span-5 sm:mt-12">
              <PhotoTile
                photo={coverSongPhoto}
                isSaved={savedIds.includes(coverSongPhoto.id)}
                onToggleSave={onToggleSave}
                onOpenLightbox={onOpenLightbox}
                tileClassName="cover-photo-horizontal"
                locationBadge="Grades 3 & 4 Songs"
              />
            </div>
          </div>
        </div>

        <blockquote className="cover-quote max-w-3xl mx-auto text-center">
          <div className="quote-rule-top h-px w-full bg-[#B8892D]/50" />
          <p className="py-8 font-serif italic text-xl sm:text-2xl lg:text-[1.7rem] leading-relaxed text-[#0F1B33]">
            “Students offered a handmade welcome card and a creatively crafted paper ball, while Grades 3 and 4 sang songs dedicated to him, filling the afternoon with warmth and cheer.”
          </p>
          <div className="quote-rule-bottom h-px w-full bg-[#B8892D]/50" />
        </blockquote>
      </section>

      {/* Curated Chapters 01–06 */}
      {CHAPTERS.map((chapter, chIdx) => (
        <section
          key={chapter.id}
          id={chapter.id}
          className="scroll-mt-24 pt-12 border-t border-stone-300/80 space-y-16"
        >
          {/* Running Folio + Chapter Masthead */}
          <div>
            <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.22em] uppercase text-stone-400 pb-6">
              <span className="tabular-nums">
                FOLIO {String(chIdx + 2).padStart(2, '0')} · CHAPTER {chapter.number}
              </span>
              <span>THE CHOICE SCHOOL · PREPARATORY SECTION</span>
            </div>

            <header className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end pb-8 border-b border-stone-200/80">
              <div
                className={`lg:col-span-7 flex items-baseline gap-5 ${
                  chapter.id === 'sports' ? 'sports-dir-head' : 'chapter-stagger'
                }`}
              >
                <span className="chapter-num font-serif text-5xl sm:text-6xl font-medium text-[#B8892D] tabular-nums leading-none">
                  {chapter.number}
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] text-[#0F1B33]">
                  {chapter.title}
                </h2>
              </div>

              <div
                className={`lg:col-span-5 lg:text-right ${
                  chapter.id === 'sports' ? 'sports-dir-head' : 'chapter-stagger'
                }`}
              >
                {chapter.id === 'parents' ? (
                  <div className="parents-ratio-stat inline-flex flex-col lg:items-end gap-1">
                    <span className="font-serif text-4xl sm:text-5xl font-semibold text-[#0F1B33] tabular-nums leading-none">
                      70:30
                    </span>
                    <span className="text-xs font-semibold tracking-widest uppercase text-[#8A6218]">
                      Parent Engagement Programme
                    </span>
                  </div>
                ) : (
                  <p className="text-sm leading-relaxed text-stone-600">
                    {chapter.subtitle}
                  </p>
                )}
              </div>
            </header>
          </div>

          {/* Stories inside Chapter */}
          <div className="space-y-20">
            {chapter.stories.map((story, stIdx) => {
              const isFullWidthShowcase =
                story.photos.length >= 6 || story.id === 'cmfri-grade4';
              const reverseColumns = !isFullWidthShowcase && stIdx % 2 === 1;
              const isParentStory = chapter.id === 'parents';
              const isHindustani = story.id === 'hindustani-music';

              return (
                <article
                  key={story.id}
                  id={`story-${story.id}`}
                  className={`scroll-mt-24 space-y-10 ${
                    isParentStory ? 'parent-story-block' : ''
                  }`}
                >
                  {isFullWidthShowcase ? (
                    /* Wide Exhibition Layout (Reading Tree, Star Search, CMFRI) */
                    <div className="space-y-10">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                        <div className="lg:col-span-5 space-y-3">
                          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#8A6218]">
                            <span>{story.kicker}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-stone-500">{story.grades}</span>
                          </div>
                          <h3
                            className={`font-serif text-2xl sm:text-3xl lg:text-[2.15rem] leading-snug text-[#0F1B33] ${
                              story.id === 'reading-tree' ? 'reading-title' : ''
                            }`}
                          >
                            {story.title}
                          </h3>

                          {/* Star Search 7 Events Editorial Sequence */}
                          {story.highlights && (
                            <ol className="pt-4 border-t border-stone-200/80 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2.5">
                              {story.highlights.map((item, idx) => (
                                <li
                                  key={item}
                                  className="star-event-step flex items-baseline gap-2 text-xs font-medium text-[#0F1B33]"
                                >
                                  <span className="font-serif text-sm text-[#B8892D] tabular-nums">
                                    {String(idx + 1).padStart(2, '0')}
                                  </span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ol>
                          )}
                        </div>
                        <div className="lg:col-span-7 space-y-4 text-[15.5px] leading-[1.78] text-stone-700 max-w-prose">
                          {story.paragraphs.map((para, idx) => (
                            <p key={idx} className={idx === 0 ? 'drop-cap' : ''}>
                              {para}
                            </p>
                          ))}
                        </div>
                      </div>

                      <StoryGallery
                        story={story}
                        savedIds={savedIds}
                        onToggleSave={onToggleSave}
                        onOpenLightbox={onOpenLightbox}
                      />
                    </div>
                  ) : (
                    /* Alternating Asymmetric 5/7 Spread */
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                      <div
                        className={`lg:col-span-5 space-y-4 ${
                          reverseColumns ? 'lg:order-2' : 'lg:order-1'
                        }`}
                      >
                        <div
                          className={`parent-text-step flex flex-wrap items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#8A6218] ${
                            isHindustani ? 'hindustani-copy' : ''
                          }`}
                        >
                          <span>{story.kicker}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-stone-500 tabular-nums">
                            {story.grades}
                          </span>
                        </div>

                        <div
                          className={`parent-text-step flex items-end justify-between gap-4 ${
                            isHindustani ? 'hindustani-copy' : ''
                          }`}
                        >
                          <h3
                            className={`font-serif text-2xl sm:text-3xl leading-snug text-[#0F1B33] ${
                              story.id === 'jerry-amaldev' ? 'jerry-title' : ''
                            }`}
                          >
                            {story.title}
                          </h3>

                          {/* Subtle acoustic hairlines beside World Music Day heading */}
                          {story.id === 'yoga-music-day' && (
                            <div
                              aria-hidden="true"
                              className="hidden sm:flex items-end gap-1 h-7 pb-1 shrink-0"
                            >
                              {[0, 0.25, 0.5, 0.15, 0.4].map((delay, i) => (
                                <span
                                  key={i}
                                  className="waveform-bar w-[2px] h-full rounded-full bg-[#B8892D]/70"
                                  style={{animationDelay: `${delay}s`}}
                                />
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Animated "20" editorial statistic for Mr Jerry Amaldev */}
                        {story.id === 'jerry-amaldev' && (
                          <div className="py-3 border-y border-stone-200/80 flex items-baseline gap-4">
                            <span
                              data-singers-count="20"
                              className="font-serif text-4xl font-semibold text-[#B8892D] tabular-nums leading-none"
                            >
                              20
                            </span>
                            <span className="text-xs font-semibold tracking-wider uppercase text-stone-600">
                              Grade 5 Singers · Weekly Vocal Programme
                            </span>
                          </div>
                        )}

                        {/* Dedicated tabular date readout for RCM Eye Check-up Camp */}
                        {story.id === 'eye-checkup' && (
                          <div className="eye-camp-date py-2.5 border-y border-stone-200/80 flex items-baseline justify-between gap-4">
                            <span className="font-serif text-2xl font-medium text-[#0F1B33] tabular-nums">
                              23–24 June
                            </span>
                            <span className="text-[11px] font-semibold tracking-widest uppercase text-[#8A6218]">
                              RCM Hospital Vision Screening
                            </span>
                          </div>
                        )}

                        <div className="h-px w-12 bg-[#B8892D]/80" />

                        <div
                          className={`parent-text-step space-y-4 text-[15px] leading-[1.78] text-stone-700 max-w-prose ${
                            isHindustani ? 'hindustani-copy' : ''
                          }`}
                        >
                          {story.paragraphs.map((para, idx) => (
                            <p key={idx} className={idx === 0 ? 'drop-cap' : ''}>
                              {para}
                            </p>
                          ))}
                        </div>

                        {/* Doctors' Day Parent-Doctor Editorial Index */}
                        {story.id === 'doctors-day' && (
                          <div className="pt-4 border-t border-stone-200/80 space-y-3">
                            {DOCTORS_DAY_PANEL.map((doc) => (
                              <div
                                key={doc.name}
                                className="doctor-entry pb-2.5 border-b border-stone-200/60 last:border-b-0 last:pb-0"
                              >
                                <p className="font-serif text-base font-medium text-[#0F1B33]">
                                  {doc.name}
                                </p>
                                <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6218] mt-0.5">
                                  {doc.role}
                                </p>
                                <p className="text-xs text-stone-600 mt-0.5">
                                  {doc.topic}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div
                        className={`lg:col-span-7 ${
                          reverseColumns ? 'lg:order-1' : 'lg:order-2'
                        }`}
                      >
                        <StoryGallery
                          story={story}
                          savedIds={savedIds}
                          onToggleSave={onToggleSave}
                          onOpenLightbox={onOpenLightbox}
                        />
                      </div>
                    </div>
                  )}

                  {/* Hairline-bounded Editorial Pull Quote */}
                  {story.pullQuote && (
                    <blockquote className="max-w-3xl mx-auto py-8 border-y border-stone-300/80 text-center">
                      <p className="font-serif italic text-xl sm:text-2xl lg:text-[1.7rem] leading-relaxed text-[#0F1B33]">
                        “{story.pullQuote}”
                      </p>
                    </blockquote>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
