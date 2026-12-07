import {useEffect, useRef, useState} from 'react';
import {
  ArrowDown,
  LayoutGrid,
  BookOpen,
  Download,
  Copy,
  Check,
} from 'lucide-react';
import {EDITION_META, KEY_METRICS} from '../data/newsletterData';
import {SafeImage} from './SafeImage';
import {
  createEditorialSplit,
  getPrefersReducedMotion,
  gsap,
  scrollToTarget,
} from '../lib/motionSystem';

export type ViewMode = 'editorial' | 'masonry';

interface HeroSectionProps {
  viewMode: ViewMode;
  onSelectViewMode: (mode: ViewMode) => void;
  onInspectCover: () => void;
  savedCount: number;
}

export function HeroSection({
  viewMode,
  onSelectViewMode,
  onInspectCover,
  savedCount,
}: HeroSectionProps) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copying' | 'copied'>(
    'idle'
  );
  const heroRootRef = useRef<HTMLElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const wordPrepRef = useRef<HTMLSpanElement>(null);
  const wordPostRef = useRef<HTMLSpanElement>(null);
  const leadHeadlineRef = useRef<HTMLParagraphElement>(null);
  const leadCopyRef = useRef<HTMLParagraphElement>(null);
  const ctaGroupRef = useRef<HTMLDivElement>(null);
  const coverStageRef = useRef<HTMLDivElement>(null);
  const coverButtonRef = useRef<HTMLButtonElement>(null);
  const kpiStripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (getPrefersReducedMotion()) return;

    const root = heroRootRef.current;
    if (!root) return;

    const splitPrep = createEditorialSplit(wordPrepRef.current, 'words');

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {ease: 'power3.out'},
      });

      if (metaRef.current) {
        tl.from(metaRef.current, {
          opacity: 0,
          letterSpacing: '0.32em',
          duration: 0.75,
        });
      }

      if (ruleRef.current) {
        tl.from(
          ruleRef.current,
          {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 0.65,
          },
          '-=0.45'
        );
      }

      if (splitPrep?.words && splitPrep.words.length > 0) {
        tl.from(
          splitPrep.words,
          {
            y: 28,
            opacity: 0,
            duration: 0.7,
            stagger: 0.08,
          },
          '-=0.45'
        );
      }

      if (wordPostRef.current) {
        tl.from(
          wordPostRef.current,
          {
            y: 26,
            opacity: 0,
            duration: 0.7,
          },
          '-=0.52'
        );
      }

      if (coverButtonRef.current) {
        tl.from(
          coverButtonRef.current,
          {
            clipPath: 'inset(14% 0% 0% 0% round 1rem)',
            scale: 1.035,
            opacity: 0,
            duration: 0.95,
            ease: 'power3.out',
          },
          '-=0.65'
        );
      }

      if (leadHeadlineRef.current || leadCopyRef.current) {
        tl.from(
          [leadHeadlineRef.current, leadCopyRef.current].filter(Boolean),
          {
            y: 16,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
          },
          '-=0.6'
        );
      }

      if (ctaGroupRef.current) {
        const ctaButtons = ctaGroupRef.current.querySelectorAll('.hero-cta');
        if (ctaButtons.length > 0) {
          tl.from(
            ctaButtons,
            {
              y: 12,
              opacity: 0,
              duration: 0.45,
              stagger: 0.08,
            },
            '-=0.42'
          );
        }
      }

      // Subtle scroll-linked parallax + photographic depth on the front cover artwork
      if (coverStageRef.current && coverButtonRef.current) {
        gsap.to(coverButtonRef.current, {
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
        const coverImg = coverButtonRef.current.querySelector('img');
        if (coverImg) {
          gsap.fromTo(
            coverImg,
            {scale: 1.04},
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: root,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.7,
              },
            }
          );
        }
      }

      // KPI Strip tabular counters on viewport entry
      if (kpiStripRef.current) {
        const counters = kpiStripRef.current.querySelectorAll<HTMLElement>(
          '[data-kpi-target]'
        );
        counters.forEach((counterEl, index) => {
          const targetValue = Number(counterEl.dataset.kpiTarget || '0');
          const tracker = {val: 0};
          gsap.fromTo(
            counterEl.parentElement,
            {y: 14, opacity: 0},
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              delay: index * 0.08,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: kpiStripRef.current,
                start: 'top 90%',
                once: true,
              },
            }
          );

          gsap.to(tracker, {
            val: targetValue,
            duration: 1.25,
            delay: index * 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: kpiStripRef.current,
              start: 'top 90%',
              once: true,
            },
            onUpdate: () => {
              counterEl.textContent = String(Math.round(tracker.val));
            },
            onComplete: () => {
              counterEl.textContent = String(targetValue);
            },
          });
        });
      }
    }, root);

    // Desktop subtle cursor response for the cover plate
    const mm = gsap.matchMedia();
    let cleanupMouse = () => {};

    mm.add('(hover: hover) and (pointer: fine)', () => {
      const stage = coverStageRef.current;
      const card = coverButtonRef.current;
      if (!stage || !card) return;

      const rotX = gsap.quickTo(card, 'rotationX', {
        duration: 0.45,
        ease: 'power2.out',
      });
      const rotY = gsap.quickTo(card, 'rotationY', {
        duration: 0.45,
        ease: 'power2.out',
      });

      const handleMove = (e: MouseEvent) => {
        const rect = stage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        rotY(nx * 5);
        rotX(-ny * 4);
      };

      const handleLeave = () => {
        rotX(0);
        rotY(0);
      };

      stage.addEventListener('mousemove', handleMove);
      stage.addEventListener('mouseleave', handleLeave);

      cleanupMouse = () => {
        stage.removeEventListener('mousemove', handleMove);
        stage.removeEventListener('mouseleave', handleLeave);
      };
    });

    return () => {
      cleanupMouse();
      mm.revert();
      ctx.revert();
      splitPrep?.revert();
    };
  }, []);

  const handleCopyFullHtml = async () => {
    try {
      setCopyStatus('copying');
      const res = await fetch('/preparatory-post-edition-1.html');
      const htmlText = await res.text();
      await navigator.clipboard.writeText(htmlText);
      setCopyStatus('copied');
      setTimeout(() => setCopyStatus('idle'), 2500);
    } catch {
      setCopyStatus('idle');
    }
  };

  return (
    <section
      ref={heroRootRef}
      id="top"
      className="border-b border-stone-200/90 bg-transparent"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Typographic Masthead */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div>
              <div
                ref={metaRef}
                className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold tracking-[0.2em] uppercase text-[#8A6218]"
              >
                <span>{EDITION_META.school}</span>
                <span aria-hidden="true">·</span>
                <span>{EDITION_META.department}</span>
                <span aria-hidden="true">·</span>
                <span>{EDITION_META.edition}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{EDITION_META.academicYear}</span>
              </div>

              <div ref={ruleRef} className="mt-4 h-px w-20 bg-[#B8892D]" />

              <h1 className="mt-6 font-serif text-[clamp(3rem,6vw,5.25rem)] leading-[0.98] tracking-tight text-[#0F1B33]">
                <span ref={wordPrepRef} className="inline-block">
                  Preparatory
                </span>{' '}
                <span
                  ref={wordPostRef}
                  className="inline-block italic font-medium text-[#B8892D]"
                >
                  Post
                </span>
              </h1>

              <p
                ref={leadHeadlineRef}
                className="mt-6 font-serif text-2xl sm:text-[1.75rem] leading-snug text-[#0F1B33]/90 max-w-xl"
              >
                {EDITION_META.themeHeadline}
              </p>

              <p
                ref={leadCopyRef}
                className="mt-4 text-base leading-[1.75] text-stone-600 max-w-xl"
              >
                An editorial chronicle of Grades 3, 4 and 5 — uniting the
                Founder’s campus visit, Reading Week, Star Search performances,
                parent-doctor dialogues, FIFA fever, and marine science journeys.
              </p>
            </div>

            <div className="space-y-6">
              <div
                ref={ctaGroupRef}
                className="flex flex-wrap items-center gap-3"
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectViewMode('editorial');
                    requestAnimationFrame(() => {
                      scrollToTarget('#cover-story', {offset: -76});
                    });
                  }}
                  className="hero-cta inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#FBF9F5] bg-[#0F1B33] hover:bg-[#192C52] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8892D]"
                >
                  <BookOpen className="w-4 h-4 text-[#D4AF5A]" aria-hidden="true" />
                  <span>Read Magazine Edition</span>
                </button>

                <a
                  href="/preparatory-post-edition-1.html"
                  download="Preparatory_Post_Edition_1_2026-27.html"
                  className="hero-cta inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#0F1B33] border border-stone-300 hover:border-[#B8892D] hover:bg-white rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8892D]"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download HTML</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyFullHtml}
                  className="hero-cta inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#0F1B33] border border-stone-300 hover:border-[#B8892D] hover:bg-white rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8892D]"
                >
                  {copyStatus === 'copied' ? (
                    <Check className="w-4 h-4 text-[#B8892D]" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>
                    {copyStatus === 'copied'
                      ? 'Copied Offline HTML'
                      : copyStatus === 'copying'
                        ? 'Preparing...'
                        : 'Copy Offline HTML'}
                  </span>
                </button>
              </div>

              <div className="pt-4 border-t border-stone-200/90 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-500">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span>{EDITION_META.tagline}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">60 Campus Photographs</span>
                  {savedCount > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#0F1B33] tabular-nums">
                        {savedCount} Saved Keepsakes
                      </span>
                    </>
                  )}
                </div>

                <a
                  href="#newsletter-workspace"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToTarget('#newsletter-workspace', {offset: -76});
                  }}
                  className="inline-flex items-center gap-1.5 font-medium text-[#0F1B33] hover:text-[#B8892D] transition-colors whitespace-nowrap"
                >
                  <span>Scroll to stories</span>
                  <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Framed Cover Artwork with Desktop Cursor Response & Parallax */}
          <div
            ref={coverStageRef}
            className="lg:col-span-5 flex items-center justify-center [perspective:1200px]"
          >
            <button
              ref={coverButtonRef}
              type="button"
              onClick={onInspectCover}
              aria-label="Inspect Edition 1 Front Cover in full view"
              className="group relative w-full max-w-[460px] rounded-2xl overflow-hidden bg-[#0F1B33] shadow-[0_32px_70px_-20px_rgba(15,27,51,0.34),0_6px_20px_-6px_rgba(15,27,51,0.18)] border border-[#B8892D]/35 cursor-pointer will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8892D]"
            >
              <SafeImage
                src={EDITION_META.coverImage}
                alt="The Choice School Preparatory Post Edition 1 Front Cover — Precious Moments with Uncle JT"
                loading="eager"
                className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.015]"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#091224]/92 via-[#091224]/45 to-transparent flex items-end justify-between text-left opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-200">
                <div>
                  <p className="text-[11px] font-semibold tracking-widest uppercase text-[#D4AF5A]">
                    Inaugural Cover Plate
                  </p>
                  <p className="text-sm font-medium text-white mt-0.5">
                    Edition 1 · 2026–27
                  </p>
                </div>
                <span className="text-xs font-medium text-white/95 underline underline-offset-4">
                  Inspect Cover
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Full-Width 4-Column Tabular KPI Editorial Strip with Vertical Hairlines */}
        <div
          ref={kpiStripRef}
          className="mt-14 pt-8 pb-2 border-t border-stone-200 grid grid-cols-2 lg:grid-cols-4 gap-y-8 lg:gap-y-0 lg:divide-x lg:divide-stone-300/80"
        >
          {KEY_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={`space-y-1.5 ${
                idx === 0 ? 'lg:pr-8' : idx === 3 ? 'lg:pl-8' : 'lg:px-8'
              }`}
            >
              <p
                data-kpi-target={metric.value}
                className="font-serif text-4xl sm:text-[2.75rem] leading-none font-semibold text-[#0F1B33] tabular-nums"
              >
                {metric.value}
              </p>
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#8A6218] pt-1">
                {metric.label}
              </p>
              <p className="text-xs text-stone-500">{metric.context}</p>
            </div>
          ))}
        </div>

        {/* Active View Switcher Ribbon */}
        <div
          id="newsletter-workspace"
          className="no-print mt-10 pt-6 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4"
        >
          <p className="text-xs font-medium text-stone-500">
            Choose reading format — curated broadsheet flow or Pinterest-style photography archive
          </p>
          <div
            role="tablist"
            aria-label="Reading format"
            className="inline-flex items-center p-1 bg-[#F2EDE4] rounded-xl"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'editorial'}
              onClick={() => onSelectViewMode('editorial')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'editorial'
                  ? 'bg-white text-[#0F1B33] shadow-sm'
                  : 'text-stone-600 hover:text-[#0F1B33]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Editorial Magazine</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'masonry'}
              onClick={() => onSelectViewMode('masonry')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'masonry'
                  ? 'bg-white text-[#0F1B33] shadow-sm'
                  : 'text-stone-600 hover:text-[#0F1B33]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Pinterest Masonry Board</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
