import {useEffect, useState} from 'react';
import {Menu, Printer, X} from 'lucide-react';
import {CHAPTERS, EDITION_META, type SectionId} from '../data/newsletterData';
import {scrollToTarget} from '../lib/motionSystem';

interface HeaderProps {
  activeSection: SectionId;
  scrollProgress: number;
  onNavigateSection: (sectionId: SectionId) => void;
}

const NAV_ITEMS: {label: string; id: SectionId}[] = [
  {label: 'Cover Story', id: 'cover-story'},
  {label: 'Campus', id: 'campus'},
  {label: 'Arts', id: 'arts'},
  {label: 'Wellbeing', id: 'wellbeing'},
  {label: 'Field Trips', id: 'trips'},
];

export function Header({
  activeSection,
  scrollProgress,
  onNavigateSection,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (id: SectionId) => {
    setMobileMenuOpen(false);
    onNavigateSection(id);
  };

  return (
    <>
      <header className="no-print sticky top-0 z-40 bg-[#FBF9F5]/88 backdrop-blur-md border-b border-stone-200/80">
        {/* Reading Progress Hairline */}
        <div
          aria-hidden="true"
          className="h-[2px] bg-[#B8892D] origin-left transition-transform duration-150 ease-out"
          style={{transform: `scaleX(${Math.min(1, Math.max(0, scrollProgress))})`}}
        />

        <div className="max-w-[1360px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget(0);
            }}
            className="font-serif text-xl font-semibold tracking-tight text-[#0F1B33] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8892D] rounded-sm"
          >
            Preparatory Post
          </a>

          <nav
            aria-label="Newsletter sections"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8892D] rounded-sm ${
                    isActive
                      ? 'border-[#B8892D] text-[#0F1B33] font-semibold'
                      : 'border-transparent hover:border-[#B8892D]/60 hover:text-[#0F1B33]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide text-[#FBF9F5] bg-[#0F1B33] hover:bg-[#192C52] border border-[#B8892D]/50 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8892D]"
            >
              <Printer className="w-3.5 h-3.5 text-[#D4AF5A]" aria-hidden="true" />
              <span>Print Edition</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open editorial chapter menu"
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0F1B33] hover:bg-[#F2EDE4] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8892D]"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Editorial Mobile Menu */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Edition 1 Chapter Directory"
          className="no-print fixed inset-0 z-50 bg-[#0F1B33] text-[#FBF9F5] flex flex-col justify-between p-6 overflow-y-auto"
        >
          <div className="flex items-center justify-between border-b border-white/15 pb-4">
            <span className="font-serif text-xl font-semibold text-white">
              Preparatory Post
            </span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close chapter menu"
              className="w-11 h-11 inline-flex items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Full chapter directory" className="my-8 space-y-5">
            <button
              type="button"
              onClick={() => handleNavClick('cover-story')}
              className="w-full flex items-baseline justify-between py-2 border-b border-white/10 text-left group cursor-pointer"
            >
              <span className="font-serif text-2xl text-white group-hover:text-[#D4AF5A] transition-colors">
                Cover Story · Uncle JT
              </span>
              <span className="text-xs tracking-widest uppercase text-[#D4AF5A] tabular-nums">
                Lead
              </span>
            </button>

            {CHAPTERS.map((chapter) => (
              <button
                key={chapter.id}
                type="button"
                onClick={() => handleNavClick(chapter.id)}
                className="w-full flex items-baseline justify-between py-2 border-b border-white/10 text-left group cursor-pointer"
              >
                <span className="font-serif text-2xl text-white group-hover:text-[#D4AF5A] transition-colors">
                  {chapter.title}
                </span>
                <span className="font-serif text-lg text-[#D4AF5A] tabular-nums">
                  {chapter.number}
                </span>
              </button>
            ))}
          </nav>

          <div className="pt-4 border-t border-white/15 flex items-center justify-between gap-4">
            <div className="text-xs text-stone-300">
              <p className="font-semibold text-white">{EDITION_META.school}</p>
              <p>{EDITION_META.edition} · {EDITION_META.academicYear}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                window.print();
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0F1B33] bg-[#D4AF5A] rounded-lg cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print Edition</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
