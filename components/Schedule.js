import React, { useEffect, useState } from "react";
import Container from "./Container";
import SectionTitle from "./SectionTitle";
import { motion } from "framer-motion";
import clsx from "clsx";
import { COMPANY_DETAILS } from "../config/company";

// Часы берутся только из конфига: Пн-Пт и Сб-Вс, без выдуманных различий по дням
const weekDays = [
  { label: "Пн", dow: 1, weekend: false },
  { label: "Вт", dow: 2, weekend: false },
  { label: "Ср", dow: 3, weekend: false },
  { label: "Чт", dow: 4, weekend: false },
  { label: "Пт", dow: 5, weekend: false },
  { label: "Сб", dow: 6, weekend: true },
  { label: "Вс", dow: 0, weekend: true },
];

function Schedule() {
  const [today, setToday] = useState(null);

  useEffect(() => {
    setToday(new Date().getDay());
  }, []);

  return (
    <Container className="py-16 sm:py-20 relative z-10 scroll-mt-24" id="schedule">
      <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-sky-300/30 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-rose-300/20 rounded-full blur-3xl -z-10 pointer-events-none" />

      <SectionTitle pretitle="Режим работы" title="Выберите своё время" spacing="mb-10">
        Подберём комфортный формат для вас и малыша.
      </SectionTitle>

      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="glass-card p-6 sm:p-10 grid gap-6 lg:grid-cols-[1fr_340px] items-stretch overflow-hidden relative"
        >
          {/* Левая часть: сводка часов и недельная сетка */}
          <div className="relative z-10 flex flex-col gap-6 min-w-0">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-4 rounded-3xl bg-white/85 backdrop-blur-md border border-sky-100/80 p-5">
                <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center shrink-0 shadow-sm">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 00-2 2z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-[#0C1A2E] mb-1">С понедельника по пятницу</h3>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-sky-600 tracking-tight leading-none tabular-nums">
                    {COMPANY_DETAILS.hoursWeekdays}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-3xl bg-white/85 backdrop-blur-md border border-rose-100 p-5">
                <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-200/70 text-rose-600 flex items-center justify-center shrink-0 shadow-sm">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-[#0C1A2E] mb-1">Суббота и воскресенье</h3>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-rose-500 tracking-tight leading-none tabular-nums">
                    {COMPANY_DETAILS.hoursWeekend}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2.5" aria-label="Расписание по дням недели">
              {weekDays.map((day) => {
                const isToday = today === day.dow;
                return (
                  <div
                    key={day.label}
                    aria-current={isToday ? "date" : undefined}
                    className={clsx(
                      "rounded-2xl border px-2 py-3.5 text-center transition-all duration-300",
                      isToday
                        ? "bg-gradient-to-br from-sky-500 to-cyan-500 border-sky-400 text-white shadow-md shadow-sky-500/25"
                        : day.weekend
                          ? "bg-rose-50/70 border-rose-100 text-slate-700"
                          : "bg-white/85 border-sky-100 text-slate-700"
                    )}
                  >
                    <div className="font-display font-extrabold text-base leading-none">
                      {day.label}
                    </div>
                    <div
                      className={clsx(
                        "text-[11px] sm:text-xs font-bold tabular-nums mt-1.5 leading-tight",
                        isToday ? "text-white/90" : "text-slate-500"
                      )}
                    >
                      {day.weekend ? COMPANY_DETAILS.hoursWeekend : COMPANY_DETAILS.hoursWeekdays}
                    </div>
                    {isToday && (
                      <div className="text-[10px] font-extrabold uppercase tracking-wider mt-1.5 text-white">
                        сегодня
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Правая часть: запись */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left bg-white/85 backdrop-blur-md p-7 rounded-3xl border border-sky-100/80 relative z-10">
            <div className="mb-6 flex items-center gap-3 bg-white px-4 py-2 rounded-full shadow-sm border border-sky-100">
              <span className="relative flex h-3 w-3" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
              </span>
              <span className="text-sm font-bold text-slate-700 uppercase tracking-widest">Круглый год</span>
            </div>

            <h3 className="text-2xl font-extrabold text-[#0C1A2E] mb-4 leading-snug text-balance">
              Работаем по предварительной записи в любое время года
            </h3>

            <p className="text-slate-600 font-medium mb-5 leading-relaxed">
              Свяжитесь с нами, чтобы забронировать удобное время для вашего малыша. Количество мест в мини-группах ограничено.
            </p>

            <a
              href="#fitness"
              className="text-sm font-bold text-sky-600 hover:text-rose-600 mb-6 inline-flex items-center gap-1.5 transition-colors"
            >
              Групповой фитнес для мам и детей (ПН / СР / ПТ) →
            </a>

            <a
              href={`tel:${COMPANY_DETAILS.phoneRaw}`}
              className="btn-primary w-full mt-auto"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.33-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Записаться сейчас
            </a>
          </div>
        </motion.div>
      </div>
    </Container>
  );
}

export default React.memo(Schedule);
