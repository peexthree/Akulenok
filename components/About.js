import React from "react";
import Container from "./Container";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import Odometer from "./Odometer";
import { COMPANY_DETAILS } from "../config/company";

const stats = [
  { value: 3, suffix: " мес+", v: "возраст начала", accent: "text-sky-600" },
  {
    value: parseFloat(COMPANY_DETAILS.rating),
    decimals: 1,
    suffix: "★",
    v: "рейтинг Яндекс.Карт",
    accent: "text-rose-500",
  },
  { value: 30, prefix: "от ", suffix: " мин", v: "длительность занятия", accent: "text-sky-600" },
];

const reasons = [
  "Наши специалисты имеют педагогическое и профильное образование и постоянно повышают квалификацию.",
  "Мы используем современные технологии и многоступенчатую систему очистки воды, соответствующую требованиям санитарных правил.",
  "Комфорт и безопасность для детей и взрослых.",
  "Индивидуальный подход к каждому и персональная программа тренировок.",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const About = () => {
  return (
    <Container className="relative">
      {/* Aurora Glow сквозь воду */}
      <div className="absolute top-12 left-10 w-80 h-80 bg-sky-300/30 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-12 right-10 w-80 h-80 bg-rose-300/20 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div id="about" className="grid gap-12 lg:gap-12 lg:grid-cols-2 items-center relative z-10 py-24 scroll-mt-24">
        {/* Левая колонка */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="relative p-2"
        >
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-64 h-64 sm:w-80 sm:h-80 opacity-15 rotate-12 pointer-events-none -z-10">
            <Image src="/img/play.webp" alt="" fill className="object-contain" sizes="(max-width: 768px) 256px, 320px" />
          </div>

          <motion.div
            variants={itemVariants}
            className="badge-pretitle mb-4"
          >
            О центре
          </motion.div>

          <motion.h2 variants={itemVariants} className="text-4xl sm:text-5xl font-extrabold text-[#0C1A2E] mb-6 leading-[1.1] tracking-tight">
            Про нас
          </motion.h2>
          <motion.p variants={itemVariants} className="text-lg sm:text-xl text-slate-600 leading-relaxed z-10 relative font-medium">
            Семейный аквацентр в г. Туймазы: грудничковое плавание, раннее и семейное плавание, а также женский и детский фитнес (ритмика, ОФП, гимнастика, стретчинг). Комфортные условия для здоровья всей семьи.
          </motion.p>

          <motion.div variants={containerVariants} className="mt-8 grid grid-cols-3 gap-3 sm:gap-4 z-10 relative">
            {stats.map((s) => (
              <motion.div
                key={s.v}
                variants={itemVariants}
                className="glass-card p-3 sm:p-5 text-center hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`font-display text-xl sm:text-3xl font-extrabold mb-1 tracking-tight ${s.accent}`}>
                  <Odometer
                    value={s.value}
                    decimals={s.decimals || 0}
                    prefix={s.prefix || ""}
                    suffix={s.suffix || ""}
                  />
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-600">{s.v}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Правая колонка */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative group h-full"
        >
          <div className="glass-card p-8 sm:p-10 pb-28 sm:pb-32 relative overflow-hidden h-full flex flex-col justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-sky-50/60 via-transparent to-rose-50/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />

            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0C1A2E] mb-6 relative z-10">
              Почему нам доверяют
            </h3>

            <ul className="space-y-5 relative z-10 pr-4 sm:pr-12">
              {reasons.map((text, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <div className="shrink-0 mt-0.5">
                    <CheckCircleIcon className="w-6 h-6 text-sky-500" aria-hidden="true" />
                  </div>
                  <span className="text-slate-600 leading-relaxed font-medium">
                    {text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="absolute -bottom-8 -right-4 sm:-bottom-12 sm:-right-8 w-44 h-44 sm:w-56 sm:h-56 pointer-events-none transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-6 z-20 drop-shadow-xl">
            <Image src="/img/love.webp" alt="Акулёнок" fill className="object-contain" sizes="(max-width: 768px) 176px, 224px" />
          </div>
        </motion.div>
      </div>
    </Container>
  );
};

export default React.memo(About);
