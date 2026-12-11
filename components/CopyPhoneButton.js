import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ClipboardDocumentIcon, CheckIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand("copy");
  } finally {
    document.body.removeChild(textarea);
  }
}

// Кнопка копирования с состоянием loading - success.
// Статус честный: успех только если буфер реально принял текст.
export default function CopyPhoneButton({ displayText, copyValue, className = "" }) {
  const [state, setState] = useState("idle"); // idle | loading | success | error
  const timers = useRef([]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const handleCopy = async () => {
    if (state === "loading") return;
    setState("loading");
    const startedAt = Date.now();
    try {
      await copyText(copyValue);
      const waited = Date.now() - startedAt;
      const minLoadingMs = reduceMotion ? 0 : 450;
      if (waited < minLoadingMs) {
        await new Promise((resolve) => setTimeout(resolve, minLoadingMs - waited));
      }
      setState("success");
      timers.current.push(setTimeout(() => setState("idle"), 2200));
    } catch {
      setState("error");
      timers.current.push(setTimeout(() => setState("idle"), 2200));
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      disabled={state === "loading"}
      aria-label={
        state === "success"
          ? "Номер телефона скопирован"
          : `Скопировать номер телефона ${displayText}`
      }
      className={clsx(
        "w-full flex items-center justify-between gap-3 p-3.5 rounded-2xl border transition-all duration-300 font-bold text-sm min-h-[44px] active:scale-[0.98]",
        state === "success"
          ? "bg-emerald-50 text-emerald-700 border-emerald-300"
          : "bg-sky-50/70 text-sky-800 border-sky-200/80 hover:bg-sky-50 hover:border-sky-300",
        className
      )}
    >
      <span className="tabular-nums">{displayText}</span>
      <span className="inline-flex items-center gap-1.5 shrink-0" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {state === "loading" ? (
            <motion.svg
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-5 w-5 animate-spin motion-reduce:animate-none"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
            </motion.svg>
          ) : state === "success" ? (
            <motion.span
              key="success"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={reduceMotion ? { duration: 0.01 } : { type: "spring", stiffness: 400, damping: 22 }}
              className="inline-flex items-center gap-1.5"
            >
              <CheckIcon className="h-5 w-5" aria-hidden="true" />
              Скопировано
            </motion.span>
          ) : state === "error" ? (
            <motion.span key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              Не удалось скопировать
            </motion.span>
          ) : (
            <motion.span
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="inline-flex items-center gap-1.5"
            >
              <ClipboardDocumentIcon className="h-5 w-5" aria-hidden="true" />
              Копировать
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </button>
  );
}
