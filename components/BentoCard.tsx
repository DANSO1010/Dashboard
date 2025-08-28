"use client";

import React from "react";
import clsx from "clsx";

type Props = {
  className?: string;
  title?: string;
  subtitle?: string;
  icon?: string;
  children?: React.ReactNode;
  onClick?: () => void;
};

export default function BentoCard({
  className,
  title,
  subtitle,
  icon,
  children,
  onClick,
}: Props) {
  return (
    <div
      data-bento-card
      onClick={onClick}
      className={clsx(
        "w-full mb-4 break-inside-avoid",
        "group relative rounded-3xl border border-white/10 bg-white/[0.05] backdrop-blur-sm",
        "p-5 shadow-sm hover:shadow-glow hover:border-white/20 transition-all duration-300",
        "outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500/60",
        "whitespace-normal break-words hyphens-auto",
        className
      )}
    >
      ...
      <div className="text-base text-white/85 overflow-hidden">{children}</div>
    </div>
  );
}
