import {useEffect, useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

export const MOTION_EASE = {
  editorial: 'power3.out',
  calm: 'power2.out',
  legato: 'sine.out',
  energetic: 'expo.out',
} as const;

export function getPrefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

let activeLenis: Lenis | null = null;

/**
 * Smoothly scrolls to a target selector or element ID via Lenis when active,
 * falling back to native smooth/auto scrolling when reduced motion is enabled.
 */
export function scrollToTarget(
  target: string | HTMLElement | number,
  options?: {offset?: number; immediate?: boolean}
) {
  const reduced = getPrefersReducedMotion();
  const offset = options?.offset ?? -72;

  if (activeLenis && !reduced) {
    activeLenis.scrollTo(target, {
      offset: typeof target === 'number' ? 0 : offset,
      immediate: options?.immediate ?? false,
      duration: 1.15,
    });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({
      top: target,
      behavior: reduced || options?.immediate ? 'auto' : 'smooth',
    });
    return;
  }

  const el =
    typeof target === 'string'
      ? (document.querySelector(target) as HTMLElement | null)
      : target;
  if (el) {
    el.scrollIntoView({
      behavior: reduced || options?.immediate ? 'auto' : 'smooth',
      block: 'start',
    });
  }
}

/**
 * Initializes Lenis smooth scrolling synchronized with GSAP ScrollTrigger.
 * Cleans up RAF/ticker listeners and destroys the Lenis instance on unmount.
 */
export function useLenisSmoothScroll(onProgress?: (progress: number) => void) {
  const onProgressRef = useRef(onProgress);
  onProgressRef.current = onProgress;

  useEffect(() => {
    const updateFallbackProgress = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      onProgressRef.current?.(
        max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      );
    };

    if (getPrefersReducedMotion()) {
      updateFallbackProgress();
      window.addEventListener('scroll', updateFallbackProgress, {passive: true});
      return () => {
        window.removeEventListener('scroll', updateFallbackProgress);
      };
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    activeLenis = lenis;

    const handleScroll = ({scroll, limit}: {scroll: number; limit: number}) => {
      ScrollTrigger.update();
      onProgressRef.current?.(
        limit > 0 ? Math.min(1, Math.max(0, scroll / limit)) : 0
      );
    };

    lenis.on('scroll', handleScroll);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);
    updateFallbackProgress();

    return () => {
      activeLenis = null;
      lenis.off('scroll', handleScroll);
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
    };
  }, []);
}

/**
 * Helper to split typography with SplitType and register clean revert on cleanup.
 */
export function createEditorialSplit(
  element: HTMLElement | null,
  types: 'words' | 'lines' | 'words,lines' = 'words'
): SplitType | null {
  if (!element) return null;
  return new SplitType(element, {types});
}

/**
 * Expands thin antique-gold dividers smoothly from left or center.
 */
export function animateGoldRule(
  element: Element | null,
  trigger: Element | null,
  origin: 'left center' | 'center center' = 'left center',
  duration = 0.75
) {
  if (!element || !trigger) return;
  gsap.from(element, {
    scaleX: 0,
    transformOrigin: origin,
    duration,
    ease: MOTION_EASE.editorial,
    scrollTrigger: {
      trigger,
      start: 'top 88%',
      once: true,
    },
  });
}

/**
 * Batch-reveals multi-photo editorial grids using a single shared ScrollTrigger.batch
 * watcher to avoid spawning excessive triggers while staggering items cleanly.
 */
export function batchRevealElements(
  elements: Element[] | NodeListOf<Element>,
  fromVars: gsap.TweenVars,
  toVars: gsap.TweenVars = {}
): ScrollTrigger[] {
  const list = Array.from(elements);
  if (list.length === 0) return [];
  gsap.set(list, fromVars);
  return ScrollTrigger.batch(list, {
    start: 'top 90%',
    once: true,
    onEnter: (batch) => {
      gsap.to(batch, {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        clipPath: 'inset(0% 0% 0% 0% round 1rem)',
        duration: 0.78,
        stagger: 0.08,
        ease: MOTION_EASE.editorial,
        overwrite: 'auto',
        ...toVars,
      });
    },
  });
}

export {gsap, ScrollTrigger};
