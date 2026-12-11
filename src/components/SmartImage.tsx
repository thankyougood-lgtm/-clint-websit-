import { cn } from "../lib/utils";

type SmartImageProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/** Serves an 800px WebP to small screens and the full WebP to large screens. */
export function SmartImage({ src, alt, className, sizes = "100vw", priority = false }: SmartImageProps) {
  const small = src.replace(/\.webp$/, "-800.webp");
  return (
    <img
      src={src}
      srcSet={`${small} 800w, ${src} 1184w`}
      sizes={sizes}
      alt={alt}
      width={1184}
      height={880}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
