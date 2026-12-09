'use client';

import Image from 'next/image';
import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { galleryVideo } from '../lib/content';

export function HeroMedia() {
  const video = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [hasFrame, setHasFrame] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const {connection} = navigator as Navigator & {connection?: EventTarget & {saveData?: boolean}};
    function updatePreference() {
      if (reducedMotion.matches || connection?.saveData) {
        video.current?.pause();
        return;
      }
      setEnabled(true);
    }
    updatePreference();
    reducedMotion.addEventListener('change', updatePreference);
    connection?.addEventListener('change', updatePreference);
    return () => {
      reducedMotion.removeEventListener('change', updatePreference);
      connection?.removeEventListener('change', updatePreference);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    video.current?.play().catch(() => {
      // Autoplay may be blocked. Keep the poster and offer the play control.
    });
  }, [enabled]);

  async function toggle() {
    if (playing) {
      video.current?.pause();
      return;
    }
    if (!enabled) {
      setEnabled(true);
      return;
    }
    try {
      await video.current?.play();
    } catch {
      setError(true);
    }
  }

  return <>
    <div className="hero-media" aria-hidden="true">
      <Image src={galleryVideo.poster} alt="" fill sizes="(max-width: 760px) 100vw, 58vw" preload />
      {enabled && <video
        ref={video} className={hasFrame ? 'has-frame' : ''}
        src={galleryVideo.src} muted loop playsInline preload="none" tabIndex={-1}
        onPlaying={() => {setHasFrame(true);setPlaying(true);setError(false);}}
        onPause={() => setPlaying(false)}
        onError={() => {setPlaying(false);setHasFrame(false);setError(true);}}
      />}
    </div>
    {!error && <button className="hero-video-control" type="button" onClick={toggle} aria-label={playing ? 'Mettre le reel en pause' : 'Lire le reel'}>
      {playing ? <Pause size={17} aria-hidden="true"/> : <Play size={17} aria-hidden="true"/>}
    </button>}
  </>;
}
