import { useEffect, useState } from 'react';

const FALLBACK_IMAGE = '/images/placeholders/product-placeholder.svg';

export const SafeImage = ({ src, alt = '', fallbackSrc = FALLBACK_IMAGE, onError, ...props }) => {
  const [imageSrc, setImageSrc] = useState(src || fallbackSrc);

  useEffect(() => {
    setImageSrc(src || fallbackSrc);
  }, [src, fallbackSrc]);

  const handleError = () => {
    if (imageSrc !== fallbackSrc) {
      setImageSrc(fallbackSrc);
      onError?.();
    }
  };

  return <img src={imageSrc} alt={alt} onError={handleError} {...props} />;
};
