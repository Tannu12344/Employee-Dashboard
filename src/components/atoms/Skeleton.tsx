import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export interface SkeletonProps
  extends HTMLAttributes<HTMLDivElement> {
  rounded?: "sm" | "md" | "lg" | "full";
}

const roundedClasses = {
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  full: "rounded-full",
};

export function Skeleton({
  className,
  rounded = "md",
  ...props
}: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse bg-surface-muted",
        roundedClasses[rounded],
        className
      )}
      {...props}
    />
  );
}