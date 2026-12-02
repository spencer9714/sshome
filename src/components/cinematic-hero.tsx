'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react';
import { heroFadeDuration, heroSceneDuration, heroScenes } from '@/data/hero-scenes';

const motionQuery = '(prefers-reduced-motion: reduce)';
const subscribeMotion = (listener: () => void) => {
  const media = window.matchMedia(motionQuery);
  media.addEventListener('change', listener);
  return () => media.removeEventListener('change', listener);
};
const getReducedMotion = () => window.matchMedia(motionQuery).matches;
const subscribeVisibility = (listener: () => void) => {
  document.addEventListener('visibilitychange', listener);
  return () => document.removeEventListener('visibilitychange', listener);
};
const getPageVisible = () => document.visibilityState !== 'hidden';
const serverReducedMotion = () => false;
const serverPageVisible = () => true;

export function CinematicHero({ children, language }: { children: ReactNode; language: 'en' | 'zh-Hant' }) {
  const zh = language === 'zh-Hant';
  const reducedMotion = useSyncExternalStore(subscribeMotion, getReducedMotion, serverReducedMotion);
  const pageVisible = useSyncExternalStore(subscribeVisibility, getPageVisible, serverPageVisible);
  const [active, setActive] = useState(0);
  const [outgoing, setOutgoing] = useState<number | null>(null);
  const [requested, setRequested] = useState<number | null>(null);
  const [announcement, setAnnouncement] = useState<number | null>(null);
  const [ready, setReady] = useState<number[]>([]);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const root = useRef<HTMLElement>(null);
  const activeRef = useRef(0);
  const requestedRef = useRef<number | null>(null);
  const rotation = useRef({ index: 0, remaining: heroSceneDuration });
  const next = (active + 1) % heroScenes.length;
  const playing = !paused && !reducedMotion && pageVisible && inView;
  const scene = heroScenes[active];
  const announcedScene = announcement === null ? null : heroScenes[announcement];

  const activate = useCallback((index: number) => {
    setAnnouncement(requestedRef.current === index ? index : null);
    requestedRef.current = null;
    setRequested(null);
    if (activeRef.current === index) return;
    setOutgoing(activeRef.current);
    activeRef.current = index;
    rotation.current = { index, remaining: heroSceneDuration };
    setActive(index);
  }, []);

  const loaded = useCallback((index: number, element: HTMLImageElement) => {
    void element.decode().catch(() => {}).then(() => {
      setReady(current => current.includes(index) ? current : [...current, index]);
      if (requestedRef.current === index) activate(index);
    });
  }, [activate]);

  function choose(index: number) {
    requestedRef.current = index;
    if (ready.includes(index)) activate(index);
    else {
      setRequested(index);
    }
  }

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.05 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const nextReady = ready.includes(next);
  useEffect(() => {
    if (!playing || !nextReady || requested !== null) return;
    const started = performance.now();
    const timer = window.setTimeout(() => activate(next), rotation.current.remaining);
    return () => {
      window.clearTimeout(timer);
      if (rotation.current.index === active) {
        rotation.current.remaining = Math.max(0, rotation.current.remaining - (performance.now() - started));
      }
    };
  }, [active, activate, next, nextReady, playing, requested]);

  useEffect(() => {
    if (outgoing === null) return;
    const timer = window.setTimeout(() => setOutgoing(null), reducedMotion ? 0 : heroFadeDuration);
    return () => window.clearTimeout(timer);
  }, [active, outgoing, reducedMotion]);

  return <section ref={root} className="home-hero" aria-labelledby="home-title" aria-roledescription={zh ? '照片輪播' : 'slideshow'} aria-busy={requested !== null} data-playing={playing}>
    <div className="hero-image-frame">
      {heroScenes.map((photo, index) => {
        // Preload one scene ahead and keep decoded photos available for a smooth return.
        const mounted = ready.includes(index) || index === active || index === outgoing || index === requested
          || (ready.includes(active) && !reducedMotion && inView && pageVisible && index === next);
        const ratio = photo.width / photo.height;
        return <div key={photo.id} hidden={!mounted} aria-hidden={index !== active} className={`hero-scene${index === active ? ' is-active' : ''}${index === outgoing ? ' is-outgoing' : ''}`} data-scene={photo.id} data-motion={photo.motion} data-animating={index === active || index === outgoing} style={{ '--scene-position': photo.position, '--scene-mobile-position': photo.mobilePosition, '--scene-origin': photo.origin } as CSSProperties}>
          <Image src={photo.src} alt={photo.alt[language]} fill priority={index === 0} loading={index === 0 ? undefined : 'lazy'} fetchPriority={index === 0 ? 'high' : 'low'} quality={90} sizes={`(max-width: 767px) max(100vw, clamp(${Math.ceil(620 * ratio * 1.26)}px, ${126 * ratio}svh, ${Math.ceil(980 * ratio * 1.26)}px)), max(100vw, clamp(${Math.ceil(700 * ratio * 1.30)}px, ${130 * ratio}svh, ${Math.ceil(1100 * ratio * 1.30)}px))`} className="hero-photo" onLoad={event => loaded(index, event.currentTarget)} onError={() => {
            if (requestedRef.current === index) { requestedRef.current = null; setRequested(null); }
          }} />
        </div>;
      })}
    </div>
    <div className="hero-shade" aria-hidden="true" />
    {children}
    <div className="hero-footer">
      <Link href={zh ? `/zh-tw${scene.href}` : scene.href} className="hero-house-link"><span className="hero-location-dot" aria-hidden="true" />{scene.house}<span aria-hidden="true">↗</span></Link>
      <div className="hero-footer-actions">
        <Link href="#homes" className="hero-scroll" aria-label={zh ? '往下探索住宿' : 'Discover the collection'}><span className="hero-scroll-label">{zh ? '往下探索' : 'Discover the collection'}</span><span aria-hidden="true">↓</span></Link>
        <div className="hero-scene-controls" role="group" aria-label={zh ? '照片播放控制' : 'Photo controls'}>
          <button type="button" className="hero-scene-step" onClick={() => choose((active - 1 + heroScenes.length) % heroScenes.length)} disabled={requested !== null} aria-label={zh ? '上一張照片' : 'Previous photo'}><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m10 3-5 5 5 5" stroke="currentColor" strokeWidth="1.3" /></svg></button>
          <span className="hero-scene-count" aria-hidden="true">{String(active + 1).padStart(2, '0')} / {String(heroScenes.length).padStart(2, '0')}</span>
          <button type="button" className="hero-scene-step" onClick={() => choose(next)} disabled={requested !== null} aria-label={zh ? '下一張照片' : 'Next photo'}><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth="1.3" /></svg></button>
          <label className="hero-motion-control">
            <input type="checkbox" className="sr-only hero-motion-toggle" checked={paused} onChange={event => setPaused(event.target.checked)} aria-label={zh ? '暫停照片播放與移動' : 'Pause photo playback and motion'} />
            <svg className="hero-pause-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M4.5 2.5v9m5-9v9" stroke="currentColor" strokeWidth="1.5" /></svg>
            <svg className="hero-play-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="m5 2.5 6 4.5-6 4.5v-9Z" fill="currentColor" /></svg>
          </label>
        </div>
      </div>
    </div>
    <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">{announcedScene && announcement !== null ? `${zh ? `第 ${announcement + 1} 張，共 ${heroScenes.length} 張：` : `Photo ${announcement + 1} of ${heroScenes.length}: `}${announcedScene.alt[language]}` : ''}</p>
  </section>;
}
