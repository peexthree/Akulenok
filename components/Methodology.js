import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import Container from "./Container";
import SectionTitle from "./SectionTitle";

const services = [
  {
    num: "01",
    title: "Грудничковое плавание",
    age: "от 3 до 12 месяцев",
    desc: "Мягкая адаптация к воде, формирование правильных двигательных навыков, укрепление мышц и иммунитета в игровой форме.",
    color: "from-white via-[#F6FBFF] to-sky-100/80",
    badge: "bg-sky-100 text-sky-700",
    icon3d: "/img/3d-icons/1.webp",
  },
  {
    num: "02",
    title: "Раннее плавание",
    age: "от 1 до 7 лет",
    desc: "Обучение базовым навыкам плавания, ныряния и правильного дыхания в воде по авторской методике «осознанного погружения». Развитие навыков самоспасения на воде.",
    color: "from-sky-50 via-white to-cyan-100/70",
    badge: "bg-sky-100 text-sky-700",
    icon3d: "/img/3d-icons/4.webp",
  },
  {
    num: "03",
    title: "Семейное плавание",
    age: "для детей и родителей",
    desc: "Совместные занятия в бассейне, объединяющие физическую активность и тесную эмоциональную связь с родителем.",
    color: "from-[#ECF8FF] via-white to-sky-100/80",
    badge: "bg-sky-100 text-sky-700",
    icon3d: "/img/3d-icons/3.webp",
  },
  {
    num: "04",
    title: "Женский фитнес",
    age: "для мам и женщин · ПН / СР / ПТ",
    desc: "Фитнес, стретчинг и отличное самочувствие: утренние группы (09:00, 10:00) и вечерние (18:30, 19:30) параллельно с детскими занятиями.",
    color: "from-sky-50 via-white to-rose-100/70",
    badge: "bg-rose-50 text-rose-700 border border-rose-200/70",
    icon3d: "/img/3d-icons/2.webp",
  },
  {
    num: "05",
    title: "Детский фитнес",
    age: "от 3 до 7 лет · ПН / СР / ПТ",
    desc: "Ритмика, ОФП и гимнастика в соседнем зале в 18:30 и 19:30 - ребёнок развивается, пока мама спокойно занимается рядом.",
    color: "from-cyan-50 via-white to-sky-100/70",
    badge: "bg-sky-100 text-sky-700",
    icon3d: "/img/3d-icons/service-4-mascot.webp",
  },
];

export default function Methodology() {
  return (
    <section id="methodology" className="py-24 lg:py-32 relative bg-[#ECF8FF]/75 overflow-visible z-10 scroll-mt-24">
      <div className="absolute top-24 left-1/4 w-96 h-96 bg-sky-300/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-24 right-1/4 w-96 h-96 bg-rose-300/20 rounded-full blur-3xl pointer-events-none" />

      <Container className="relative z-10">
        <div className="flex flex-col lg:flex-row gap-14 lg:gap-20 relative items-start">
          {/* Левая липкая колонка */}
          <div className="w-full lg:w-1/3 flex flex-col items-start lg:sticky lg:top-32 self-start z-10">
            <SectionTitle
              align="left"
              spacing="mb-0"
              pretitle="Направления"
              title="Комплексный подход в воде и зале"
            >
              Используем современные методики для гармоничного развития ребёнка и восстановления мам.
            </SectionTitle>
          </div>

          {/* Правая колонка: редакционные строки услуг */}
          <div className="w-full lg:w-2/3 relative z-0">
            {services.map((service, idx) => (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: "easeOut" }}
                className={`group flex items-center gap-5 sm:gap-8 py-8 sm:py-10 px-4 sm:px-6 -mx-4 sm:-mx-6 rounded-3xl transition-colors duration-300 hover:bg-white/70 ${
                  idx === 0 ? "" : "border-t border-sky-900/10"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="font-display text-4xl sm:text-6xl font-extrabold leading-none text-sky-300/70 group-hover:text-rose-400 transition-colors duration-300 shrink-0 tabular-nums"
                >
                  {service.num}
                </span>

                <div className="flex-1 min-w-0">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 ${service.badge}`}>
                    {service.age}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0C1A2E] mb-2.5 tracking-tight text-balance">
                    {service.title}
                  </h3>
                  <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-medium max-w-2xl">
                    {service.desc}
                  </p>
                </div>

                <div className="shrink-0 hidden sm:block pointer-events-none">
                  <Image
                    src={service.icon3d}
                    alt=""
                    width={176}
                    height={176}
                    sizes="(max-width: 640px) 96px, 176px"
                    className="w-24 h-24 sm:w-40 sm:h-40 xl:w-44 xl:h-44 object-contain drop-shadow-xl transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"
                  />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
