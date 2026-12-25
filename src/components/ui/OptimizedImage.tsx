"use client";

import React, { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

type OptimizedImageProps = Omit<ImageProps, "onLoad"> & {
  wrapperClassName?: string;
};

export function OptimizedImage({
  className,
  wrapperClassName,
  alt,
  fill,
  ...props
}: OptimizedImageProps) {
  const [loaded, setLoaded] = useState(false);

  if (fill) {
    return (
      <span
        className={cn(
          "relative block h-full w-full overflow-hidden",
          wrapperClassName
        )}
      >
        {!loaded ? (
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-pulse bg-gradient-to-br from-brand-50 via-brand-100/60 to-surface-tinted"
          />
        ) : null}
        <Image
          {...props}
          fill
          alt={alt}
          onLoad={() => setLoaded(true)}
          className={cn(
            "transition-opacity duration-300",
            loaded ? "opacity-100" : "opacity-0",
            className
          )}
        />
      </span>
    );
  }

  return (
    <Image
      {...props}
      alt={alt}
      onLoad={() => setLoaded(true)}
      className={cn(
        "transition-opacity duration-300",
        loaded ? "opacity-100" : "opacity-0",
        className
      )}
    />
  );
}
