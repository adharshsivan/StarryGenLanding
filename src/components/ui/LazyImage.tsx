import React, { useState, useEffect, useRef } from 'react';
import { ImageIcon } from 'lucide-react';
import { cn } from '../../lib/utils';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  onLoad?: () => void;
  onClick?: () => void;
  style?: React.CSSProperties;
  imgStyle?: React.CSSProperties;
  loading?: "lazy" | "eager";
  decoding?: "async" | "sync" | "auto";
}

export default function LazyImage({ 
  src, 
  alt, 
  className = "", 
  containerClassName = "", 
  onLoad,
  onClick,
  style,
  imgStyle,
  loading = "lazy",
  decoding = "async"
}: LazyImageProps) {
  const [inView, setInView] = useState(loading === "eager");
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);

  // Viewport observer
  useEffect(() => {
    if (loading === "eager") {
      setInView(true);
      return;
    }

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        });
      },
      {
        rootMargin: '200px 0px 200px 0px', // start loading before it enters viewport
      }
    );

    const currentRef = containerRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      observer.disconnect();
    };
  }, [src, loading]);

  // Reset loaded status if src changes
  useEffect(() => {
    if (inView) {
      setIsLoaded(false);
      setError(false);
    }
  }, [src, inView]);

  const handleLoad = () => {
    setIsLoaded(true);
    if (onLoad) onLoad();
  };

  const handleError = () => {
    setError(true);
    setIsLoaded(true);
  };

  return (
    <div 
      ref={containerRef}
      className={cn("relative overflow-hidden bg-zinc-950/40 transform-gpu", containerClassName)} 
      style={style}
      onClick={onClick}
    >
      {/* Sleek CSS-based Shimmer Placeholder */}
      <div 
        className={cn(
          "absolute inset-0 bg-zinc-900 z-10 transition-opacity duration-500 pointer-events-none before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_1.5s_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/[0.04] before:to-transparent",
          isLoaded || error ? "opacity-0" : "opacity-100"
        )}
      />
      
      {/* Error state */}
      {error && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-zinc-950 text-zinc-700 gap-1.5 px-4 text-center">
          <ImageIcon className="w-5 h-5 opacity-30" />
          <span className="text-[9px] uppercase tracking-widest opacity-40 font-mono">Image Unavailable</span>
        </div>
      )}

      {/* Actual image */}
      {inView ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding={decoding}
          onLoad={handleLoad}
          onError={handleError}
          style={{ willChange: "opacity, transform", ...imgStyle }}
          className={cn(
            "w-full h-full object-cover transition-opacity duration-700 ease-out transform-gpu",
            isLoaded && !error ? 'opacity-100' : 'opacity-0',
            className
          )}
        />
      ) : null}
    </div>
  );
}

