import React from "react";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import clsx from "clsx";

const toneClasses = {
  sky: "bg-gradient-to-r from-sky-500 to-cyan-500 shadow-md shadow-sky-500/20",
  rose: "bg-gradient-to-r from-rose-500 to-pink-500 shadow-md shadow-rose-500/25",
  blend: "bg-gradient-to-r from-sky-500 to-rose-500 shadow-md shadow-sky-500/20",
};

const sizeClasses = {
  md: "min-h-[44px] px-4 sm:px-5 py-2 text-sm",
  lg: "min-h-[48px] px-5 sm:px-7 py-3 text-base sm:text-lg",
};

// Единый segmented-контрол: скользящая пилюля на layoutId вместо скачков цвета.
// layoutId обязан быть уникальным у каждого экземпляра на странице.
export default function TabPill({
  tabs,
  value,
  onChange,
  ariaLabel,
  layoutId,
  size = "md",
  className = "",
}) {
  const reduceMotion = useReducedMotion();

  return (
    <LayoutGroup id={layoutId}>
      <div
        role="group"
        aria-label={ariaLabel}
        className={clsx(
          "inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-[2rem] sm:rounded-full bg-white/85 backdrop-blur-md border border-white/90 shadow-soft max-w-full",
          className
        )}
      >
        {tabs.map((tab) => {
          const active = value === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(tab.id)}
              className={clsx(
                "relative inline-flex items-center justify-center gap-1.5 rounded-full font-bold transition-colors duration-200 active:scale-[0.98]",
                sizeClasses[size],
                active ? "text-white" : "text-slate-600 hover:text-sky-700"
              )}
            >
              {active && (
                <motion.span
                  layoutId={`tab-pill-${layoutId}`}
                  aria-hidden="true"
                  className={clsx(
                    "absolute inset-0 rounded-full",
                    toneClasses[tab.tone || "sky"]
                  )}
                  transition={
                    reduceMotion
                      ? { duration: 0.01 }
                      : { type: "spring", stiffness: 380, damping: 30 }
                  }
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                {tab.label}
                {tab.meta !== undefined && tab.meta !== null && (
                  <span className={active ? "text-white/80" : "text-slate-400"}>
                    ({tab.meta})
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
