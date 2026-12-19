import React, { useEffect, useRef, useState } from 'react';

interface HeroVideoProps {
  src: string;
  poster: string;
  reduceMotion?: boolean;
}

/**
 * Muted looping background video. The poster image stays visible until the video can play,
 * and the video is skipped entirely for reduced-motion or data-saver visitors.
 */
export const HeroVideo: React.FC<HeroVideoProps> = ({ src, poster, reduceMotion }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    setEnabled(!reduceMotion && !conn?.saveData);
  }, [reduceMotion]);

  useEffect(() => {
    const v = ref.current;
    if (!v || !enabled) return;
    v.muted = true;
    const p = v.play();
    if (p && typeof p.catch === 'function') p.catch(() => setReady(false));
  }, [enabled]);

  if (!enabled) return null;

  return (
    <video
      ref={ref}
      aria-hidden="true"
      tabIndex={-1}
      className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      onPlaying={() => setReady(true)}
    />
  );
};
