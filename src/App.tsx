/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {Header} from './components/Header';
import {HeroSection, type ViewMode} from './components/HeroSection';
import {EditorialView} from './components/EditorialView';
import {PinterestMasonryBoard} from './components/PinterestMasonryBoard';
import {LightboxModal, type LightboxTarget} from './components/LightboxModal';
import {Footer} from './components/Footer';
import type {PhotoAsset, SectionId} from './data/newsletterData';
import {
  ScrollTrigger,
  scrollToTarget,
  useLenisSmoothScroll,
} from './lib/motionSystem';

const SAVED_STORAGE_KEY = 'preparatory_post_saved_keepsakes_v1';
const TRACKED_SECTIONS: SectionId[] = [
  'cover-story',
  'campus',
  'arts',
  'wellbeing',
  'sports',
  'parents',
  'trips',
];

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('editorial');
  const [activeSection, setActiveSection] = useState<SectionId>('cover-story');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [lightboxTarget, setLightboxTarget] = useState<LightboxTarget | null>(
    null
  );
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useLenisSmoothScroll(setScrollProgress);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [savedIds]);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [viewMode]);

  useEffect(() => {
    if (viewMode !== 'editorial') return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id as SectionId;
            if (TRACKED_SECTIONS.includes(id)) {
              setActiveSection(id);
            }
          }
        }
      },
      {rootMargin: '-25% 0px -60% 0px', threshold: 0.01}
    );

    TRACKED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [viewMode]);

  const handleToggleSave = (photoId: string) => {
    setSavedIds((prev) =>
      prev.includes(photoId)
        ? prev.filter((id) => id !== photoId)
        : [...prev, photoId]
    );
  };

  const handleNavigateSection = (sectionId: SectionId) => {
    setViewMode('editorial');
    setActiveSection(sectionId);
    requestAnimationFrame(() => {
      setTimeout(() => {
        scrollToTarget(`#${sectionId}`, {offset: -76});
      }, 60);
    });
  };

  const handleJumpToStory = (sectionId: SectionId, storyId: string) => {
    setViewMode('editorial');
    setActiveSection(sectionId);
    requestAnimationFrame(() => {
      setTimeout(() => {
        const storyEl = document.getElementById(`story-${storyId}`);
        scrollToTarget(storyEl || `#${sectionId}`, {offset: -84});
      }, 60);
    });
  };

  const handleOpenPhotoLightbox = (photo: PhotoAsset) => {
    setLightboxTarget({type: 'photo', photo});
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] paper-grain text-[#18181B]">
      <Header
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onNavigateSection={handleNavigateSection}
      />

      <main className="flex-1">
        <HeroSection
          viewMode={viewMode}
          onSelectViewMode={setViewMode}
          onInspectCover={() => setLightboxTarget({type: 'cover'})}
          savedCount={savedIds.length}
        />

        {viewMode === 'editorial' ? (
          <EditorialView
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onOpenLightbox={handleOpenPhotoLightbox}
          />
        ) : (
          <PinterestMasonryBoard
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onOpenLightbox={handleOpenPhotoLightbox}
            onJumpToStory={handleJumpToStory}
          />
        )}
      </main>

      <Footer onNavigateSection={handleNavigateSection} />

      <LightboxModal
        target={lightboxTarget}
        savedIds={savedIds}
        onClose={() => setLightboxTarget(null)}
        onSelectPhoto={handleOpenPhotoLightbox}
        onToggleSave={handleToggleSave}
        onJumpToStory={handleJumpToStory}
      />
    </div>
  );
}
