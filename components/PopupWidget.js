import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChatBubbleLeftEllipsisIcon,
  XMarkIcon,
  PhoneIcon,
  PaperAirplaneIcon,
} from "@heroicons/react/24/outline";
import { FaWhatsapp } from "react-icons/fa";
import Image from "next/image";
import clsx from "clsx";
import { COMPANY_DETAILS } from "../config/company";
import CopyPhoneButton from "./CopyPhoneButton";

function useClickOutside(ref, onClose) {
  useEffect(() => {
    function handle(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        onClose();
      }
    }
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("mousedown", handle);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handle);
      document.removeEventListener("keydown", handleKey);
    };
  }, [ref, onClose]);
}

const actionLinks = [
  {
    name: "WhatsApp",
    icon: FaWhatsapp,
    href: COMPANY_DETAILS.whatsapp,
    external: true,
    color: "bg-[#25D366]/10 text-[#128C7E] border-[#25D366]/30 hover:bg-[#25D366] hover:text-white",
  },
  {
    name: "Telegram",
    icon: PaperAirplaneIcon,
    href: COMPANY_DETAILS.telegram,
    external: true,
    color: "bg-sky-500/10 text-sky-700 border-sky-200 hover:bg-sky-500 hover:text-white",
  },
  {
    name: "Позвонить",
    icon: PhoneIcon,
    href: `tel:${COMPANY_DETAILS.phoneRaw}`,
    external: false,
    color: "bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-500 hover:text-white",
  },
];

export default function PopupWidget() {
  const [open, setOpen] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const widgetRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!open) setShowHint(true);
    }, 15000);
    return () => clearTimeout(timer);
  }, [open]);

  // Подсказка не висит вечно поверх контента - сама скрывается через 6 секунд
  useEffect(() => {
    if (!showHint) return undefined;
    const timer = setTimeout(() => setShowHint(false), 6000);
    return () => clearTimeout(timer);
  }, [showHint]);

  const closePopup = useCallback(() => setOpen(false), []);
  useClickOutside(widgetRef, closePopup);

  const toggle = () => {
    setOpen((v) => !v);
    setShowHint(false);
  };

  return (
    <div
      ref={widgetRef}
      data-ym-section="popup-widget"
      className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-[100]"
    >
      {/* Облачко-подсказка */}
      <AnimatePresence>
        {showHint && !open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, x: 16 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.85 }}
            className="absolute bottom-16 right-0 mb-3 w-44 sm:w-52 bg-white py-3.5 pl-3.5 pr-9 rounded-2xl shadow-xl border border-sky-100 text-xs sm:text-sm font-bold text-slate-700"
          >
            Привет! <br />Связаться с нами:
            <button
              type="button"
              onClick={() => setShowHint(false)}
              aria-label="Скрыть подсказку"
              className="absolute top-1 right-1 h-8 w-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <XMarkIcon className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white border-r border-b border-sky-100 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Основная кнопка (FAB) */}
      <button
        type="button"
        onClick={toggle}
        aria-label={open ? "Закрыть окно связи" : "Связаться с нами"}
        aria-expanded={open}
        className={clsx(
          "h-14 w-14 rounded-full shadow-lg shadow-rose-500/30 flex items-center justify-center transition-all duration-300 border border-white/30",
          "bg-gradient-to-br from-rose-500 to-pink-500 text-white",
          open ? "rotate-90 scale-95" : "hover:scale-110 active:scale-90"
        )}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div
              key="close"
              initial={{ opacity: 0, rotate: -45 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 45 }}
            >
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ opacity: 0, rotate: 45 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: -45 }}
            >
              <ChatBubbleLeftEllipsisIcon className="h-6 w-6" aria-hidden="true" />
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      {/* Панель мессенджеров */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Способы связи"
            initial={{ opacity: 0, y: 16, scale: 0.95, transformOrigin: "bottom right" }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            className="absolute bottom-20 right-0 w-[calc(100vw-2rem)] max-w-80 bg-white/95 backdrop-blur-xl rounded-[2.5rem] p-6 shadow-2xl border border-sky-100 flex flex-col gap-4"
          >
            <div className="flex items-center gap-4 mb-1">
              <div className="relative w-14 h-14 shrink-0 bg-slate-50 rounded-2xl overflow-hidden border border-slate-100">
                <Image
                  src="/img/shark-code.webp"
                  alt="Акулёнок на связи"
                  fill
                  sizes="56px"
                  unoptimized
                  className="object-contain scale-110"
                />
              </div>
              <div className="flex flex-col">
                <h3 className="font-black text-ocean leading-tight">Акулёнок</h3>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" aria-hidden="true" />
                  <p className="text-xs uppercase tracking-wider text-slate-600 font-bold">На связи</p>
                </div>
              </div>
            </div>

            <p className="text-sm text-slate-600 font-medium">
              Выберите удобный способ связи, чтобы позвонить или написать нам:
            </p>

            <div className="flex flex-col gap-2.5">
              {actionLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className={clsx(
                    "flex items-center gap-3 p-3.5 rounded-2xl border transition-all duration-300 font-bold text-sm",
                    link.color
                  )}
                >
                  <link.icon className="h-5 w-5" aria-hidden="true" />
                  {link.name}
                </a>
              ))}
            </div>

            <CopyPhoneButton
              displayText={COMPANY_DETAILS.phone}
              copyValue={COMPANY_DETAILS.phone}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
