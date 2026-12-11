import React from "react";
import Container from "./Container";
import Image from "next/image";
import { motion } from "framer-motion";

const safetyFacts = [
  {
    title: "Тройная система очистки воды",
    desc: "Механическая очистка песчаным фильтром, УФ-лампы для обеззараживания от бактерий и вирусов, дезинфекция гипохлоритом натрия. Всё соответствует требованиям санитарных правил.",
    icon: (
      <svg className="w-7 h-7 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    title: "Питьевое качество",
    desc: "Вода в бассейне регулярно проходит проверку центром гигиены и эпидемиологии. Мы поддерживаем нейтральный pH 7,3, что предотвращает раздражение кожи и глаз.",
    icon: (
      <svg className="w-7 h-7 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    ),
  },
  {
    title: "Идеальные 32-33 °C",
    desc: "Строго поддерживаем температуру воды и воздуха. Тепло и комфортно, как в маминых объятиях.",
    icon: (
      <svg className="w-7 h-7 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
];

export default function Safety() {
  return (
    <Container className="py-24 relative">
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sky-300/30 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-80 bg-rose-300/20 rounded-full blur-3xl -z-10 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-3xl sm:rounded-[2.5rem] shadow-soft border border-white/90 max-w-6xl mx-auto grid lg:grid-cols-[42%_58%]"
      >
        {/* Фото-колонка: картинка живёт сама по себе, без вуали */}
        <div className="relative h-72 sm:h-80 lg:h-full lg:min-h-[560px] self-stretch group/img overflow-hidden">
          <Image
            src="/img/filtration.webp"
            alt="Фильтр бассейна и прозрачная бирюзовая вода с солнечными бликами"
            fill
            sizes="(max-width: 1024px) 100vw, 480px"
            className="absolute inset-0 h-full w-full object-cover object-[center_35%] transition-transform duration-700 group-hover/img:scale-105"
          />
          <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-md px-4 py-2 text-xs sm:text-sm font-extrabold text-sky-800 shadow-md">
            Тройная система очистки воды 24/7
          </span>
        </div>

        {/* Текстовая колонка */}
        <div className="relative bg-white/85 backdrop-blur-xl p-8 sm:p-10 lg:p-12 flex flex-col">
          <motion.div
            initial={{ scale: 0.8, rotate: -10 }}
            whileInView={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.15 }}
            viewport={{ once: true }}
            className="w-16 h-16 mb-6 bg-gradient-to-br from-sky-100 to-rose-50 rounded-3xl flex items-center justify-center shadow-inner border border-white"
          >
            <svg className="w-9 h-9 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </motion.div>

          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0C1A2E] leading-[1.1] tracking-tight">
            Чистота, которой доверяют
          </h2>
          <p className="mt-3 text-lg text-slate-600 font-medium leading-relaxed">
            Бескомпромиссный подход к качеству воды и здоровью вашего ребёнка.
          </p>

          <div className="mt-8 divide-y divide-sky-100/80">
            {safetyFacts.map((fact) => (
              <div key={fact.title} className="group flex items-start gap-4 py-5 first:pt-0 last:pb-0">
                <div className="min-w-[52px] min-h-[52px] p-3 bg-sky-50 rounded-2xl border border-sky-100 flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-110">
                  {fact.icon}
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg font-extrabold text-[#0C1A2E] leading-snug mb-1.5">
                    {fact.title}
                  </h3>
                  <p className="text-slate-600 font-medium leading-relaxed text-sm sm:text-base">
                    {fact.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </Container>
  );
}
