import {
  useEffect,
  useRef,
  useState,
  type ImgHTMLAttributes,
} from "react";

import {
  getPaoImageKey,
  paoImageDimensions,
  paoImageWidths,
} from "./paoImageManifest";

type PaoImageProps = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "src" | "srcSet" | "sizes" | "width" | "height"
> & {
  src: string;
  sizes?: string;
  fade?: boolean;
  width?: number;
  height?: number;
  fetchPriority?: "high" | "low" | "auto";
};

export function PaoImage({
  src,
  alt,
  className = "",
  sizes = "100vw",
  fade = true,
  width,
  height,
  loading = "lazy",
  fetchPriority = "auto",
  decoding = "async",
  onLoad,
  onError,
  ...rest
}: PaoImageProps) {
  const key = getPaoImageKey(src);
  const widths = paoImageWidths[key] ?? [];
  const dimensions = paoImageDimensions[key];
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  const srcSet =
    widths.length > 0
      ? widths
          .map((widthValue) => `/pao/optimized/${key}-${widthValue}.webp ${widthValue}w`)
          .join(", ")
      : undefined;

  useEffect(() => {
    setLoaded(false);
    setFailed(false);
    const image = imageRef.current;
    if (image?.complete && image.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <img
      {...rest}
      ref={imageRef}
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      width={width ?? dimensions?.[0]}
      height={height ?? dimensions?.[1]}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding={decoding}
      onLoad={(event) => {
        setLoaded(true);
        setFailed(false);
        onLoad?.(event);
      }}
      onError={(event) => {
        setLoaded(false);
        setFailed(true);
        onError?.(event);
      }}
      className={`pao-img ${fade ? "pao-img--fade" : ""} ${
        loaded ? "pao-img--loaded" : ""
      } ${failed ? "pao-img--error" : ""} ${className}`}
    />
  );
}
