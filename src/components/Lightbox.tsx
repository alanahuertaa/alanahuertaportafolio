import { useEffect, useRef } from 'react';
import { Img } from './Img';

export function Lightbox({ k, alt, onClose, children }: { k: string; alt: string; onClose: () => void; children?: React.ReactNode }) {
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    btn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      prev?.focus();
    };
  }, [onClose]);
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={alt} onClick={onClose}>
      <button ref={btn} className="lb-close" onClick={onClose} aria-label="Cerrar">×</button>
      <div className="lb-body" onClick={(e) => e.stopPropagation()}>
        <Img k={k} alt={alt} sizes="92vw" eager />
        {children}
      </div>
    </div>
  );
}
