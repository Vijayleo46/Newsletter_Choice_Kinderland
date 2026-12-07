import {useEffect, useRef} from 'react';
import {ArrowUp} from 'lucide-react';
import {CHAPTERS, EDITION_META, type SectionId} from '../data/newsletterData';
import {
  createEditorialSplit,
  getPrefersReducedMotion,
  gsap,
  scrollToTarget,
} from '../lib/motionSystem';

interface FooterProps {
  onNavigateSection: (sectionId: SectionId) => void;
}

export function Footer({onNavigateSection}: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const goldRuleRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLParagraphElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (getPrefersReducedMotion()) return;
    const footer = footerRef.current;
    if (!footer) return;

    let cancelled = false;
    let splitQuote: ReturnType<typeof createEditorialSplit> = null;
    let ctx: gsap.Context | null = null;

    const setupFooterMotion = () => {
      if (cancelled || !footerRef.current) return;
      splitQuote = createEditorialSplit(quoteRef.current, 'lines');

      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: footer,
            start: 'top 82%',
            once: true,
          },
          defaults: {ease: 'power3.out'},
        });

        if (labelRef.current) {
          tl.from(labelRef.current, {
            y: 16,
            opacity: 0,
            duration: 0.8,
          });
        }

        if (splitQuote?.lines && splitQuote.lines.length > 0) {
          tl.from(
            splitQuote.lines,
            {
              y: 20,
              opacity: 0,
              duration: 0.85,
              stagger: 0.14,
            },
            '-=0.45'
          );
        }

        if (goldRuleRef.current) {
          tl.from(
            goldRuleRef.current,
            {
              scaleX: 0,
              transformOrigin: 'center center',
              duration: 0.75,
            },
            '-=0.4'
          );
        }

        if (metaRef.current) {
          tl.from(
            metaRef.current,
            {
              y: 10,
              opacity: 0,
              duration: 0.6,
            },
            '-=0.35'
          );
        }

        if (linksRef.current) {
          const items = linksRef.current.querySelectorAll('.footer-quick-link');
          if (items.length > 0) {
            tl.from(
              items,
              {
                y: 10,
                opacity: 0,
                duration: 0.5,
                stagger: 0.06,
              },
              '-=0.35'
            );
          }
        }
      }, footer);
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(setupFooterMotion);
    } else {
      setupFooterMotion();
    }

    return () => {
      cancelled = true;
      ctx?.revert();
      splitQuote?.revert();
    };
  }, []);

  return (
    <footer ref={footerRef} className="bg-[#0F1B33] text-[#FBF9F5]">
      {/* Subtle Ivory-to-Navy Editorial Bridge */}
      <div
        aria-hidden="true"
        className="h-10 bg-gradient-to-b from-[#FBF9F5] to-[#0F1B33]"
      />

      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 pt-10 pb-16 lg:pt-14 lg:pb-20">
        <div className="max-w-3xl mx-auto text-center pb-14 border-b border-white/15">
          <p
            ref={labelRef}
            className="text-xs font-semibold tracking-[0.26em] uppercase text-[#D4AF5A]"
          >
            In Gratitude
          </p>
          <blockquote
            ref={quoteRef}
            className="mt-5 font-serif italic text-2xl sm:text-3xl lg:text-[2.15rem] leading-relaxed text-[#FBF9F5]"
          >
            “{EDITION_META.gratitudeQuote}”
          </blockquote>
          <div
            ref={goldRuleRef}
            className="mt-7 h-px w-20 bg-[#B8892D] mx-auto"
          />
          <p
            ref={metaRef}
            className="mt-4 text-[11px] tracking-[0.22em] uppercase text-stone-400 tabular-nums"
          >
            End of Edition 1 · {EDITION_META.academicYear}
          </p>
        </div>

        <div className="pt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="font-serif text-xl font-semibold text-white">
              {EDITION_META.publication}
            </p>
            <p className="mt-1.5 text-xs text-stone-300 tracking-wide">
              {EDITION_META.school} · {EDITION_META.department} ·{' '}
              {EDITION_META.edition} · {EDITION_META.academicYear}
            </p>
          </div>

          <div
            ref={linksRef}
            className="no-print flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-stone-300"
          >
            {CHAPTERS.map((chapter) => (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onNavigateSection(chapter.id)}
                className="footer-quick-link hover:text-[#D4AF5A] transition-colors whitespace-nowrap cursor-pointer tabular-nums"
              >
                {chapter.number} {chapter.title}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollToTarget(0)}
              className="footer-quick-link inline-flex items-center gap-1.5 font-semibold text-[#D4AF5A] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
