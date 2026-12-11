import React, { useEffect, useRef, useState } from "react";
import { animate, useInView, useMotionValue, useMotionValueEvent, useReducedMotion } from "framer-motion";

// Бегущие цифры: число растёт от 0 до value при появлении на экране.
// Без JS и до анимации показывается финальное значение - цены не ломаются.
export function formatOdometerValue(v, decimals = 0) {
  const fixed = Math.abs(v).toFixed(decimals);
  const [intPart, fracPart] = fixed.split(".");
  const grouped = Number(intPart).toLocaleString("ru-RU");
  return fracPart ? `${grouped}.${fracPart}` : grouped;
}

export default function Odometer({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1.4,
  className = "",
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduceMotion = useReducedMotion();
  const motionValue = useMotionValue(0);
  const [display, setDisplay] = useState(() => formatOdometerValue(value, decimals));

  useMotionValueEvent(motionValue, "change", (v) => {
    setDisplay(formatOdometerValue(v, decimals));
  });

  useEffect(() => {
    if (!inView) return undefined;
    if (reduceMotion) {
      setDisplay(formatOdometerValue(value, decimals));
      return undefined;
    }
    setDisplay(formatOdometerValue(0, decimals));
    const controls = animate(motionValue, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
    });
    return () => controls.stop();
  }, [inView, reduceMotion, value, decimals, duration, motionValue]);

  const finalLabel = `${prefix}${formatOdometerValue(value, decimals)}${suffix}`;

  return (
    <span ref={ref} aria-label={finalLabel} className={`tabular-nums ${className}`}>
      <span aria-hidden="true">
        {prefix}
        {display}
        {suffix}
      </span>
    </span>
  );
}
