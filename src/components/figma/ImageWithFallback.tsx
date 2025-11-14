import { useState } from 'react';
import type { ImgHTMLAttributes } from 'react';

type ImageWithFallbackProps = ImgHTMLAttributes<HTMLImageElement> & {
  fallback?: string;
};

const DEFAULT_FALLBACK = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="100%" height="100%" fill="%23e5e7eb"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%239ca3af" font-family="Arial" font-size="20">Image unavailable</text></svg>';

export function ImageWithFallback({ src, alt = '', fallback = DEFAULT_FALLBACK, ...props }: ImageWithFallbackProps) {
  const [errored, setErrored] = useState(false);

  // If src is undefined/empty, show fallback immediately
  const showSrc = !errored && src ? src : fallback;

  return (
    // eslint-disable-next-line jsx-a11y/alt-text
    <img
      src={String(showSrc)}
      alt={alt}
      onError={() => setErrored(true)}
      {...props}
    />
  );
}

export default ImageWithFallback;
