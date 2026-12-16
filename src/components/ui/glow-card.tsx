"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface GlowCardProps extends React.HTMLAttributes<HTMLDivElement> {
  dark?: boolean;
  lift?: boolean;
}

export function GlowCard({
  className,
  dark = false,
  lift = false,
  children,
  onMouseMove,
  onMouseLeave,
  ...props
}: GlowCardProps) {
  const [active, setActive] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
    if (!active) setActive(true);
    onMouseMove?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (active) setActive(false);
    onMouseLeave?.(e);
  };

  return (
    <div
      data-glow={active ? "on" : "off"}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "glow-card",
        dark && "glow-card-dark",
        lift && "hover:-translate-y-1",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
