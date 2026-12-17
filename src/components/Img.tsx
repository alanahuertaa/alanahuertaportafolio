import { info, src, srcSet } from '../lib/media';

type Props = { k: string; alt: string; sizes?: string; className?: string; eager?: boolean; onClick?: () => void };

export function Img({ k, alt, sizes = '100vw', className, eager, onClick }: Props) {
  const { w, h } = info(k);
  return (
    <img
      className={className}
      src={src(k)}
      srcSet={srcSet(k)}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onClick={onClick}
    />
  );
}
