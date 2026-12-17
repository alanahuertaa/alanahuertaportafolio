// Video en bucle, sin sonido, que se reproduce solo (con botón de pausa).
import { useEffect, useRef, useState } from 'react';
import { src as imgSrc } from '../lib/media';
import { useMedia } from '../lib/router';

export function LoopVideo({ name, poster, label }: { name: string; poster: string; label: string }) {
  const narrow = useMedia('(max-width: 760px)');
  const reduced = useMedia('(prefers-reduced-motion: reduce)');
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(!reduced);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (playing) v.play().catch(() => setPlaying(false));
    else v.pause();
  }, [playing, narrow]);

  return (
    <div className="loopvid">
      <video
        ref={ref}
        key={narrow ? 'm' : 'd'}
        src={`video/${name}-${narrow ? 960 : 1600}.mp4`}
        poster={imgSrc(poster, narrow ? 640 : 1600)}
        muted
        loop
        playsInline
        autoPlay={!reduced}
        preload="auto"
        aria-label={label}
      />
      <button className="loopvid-btn" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pausar video' : 'Reproducir video'}>
        {playing ? '❚❚' : '▶'}
      </button>
    </div>
  );
}
