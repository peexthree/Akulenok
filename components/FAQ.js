import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Container from "./Container";
import SectionTitle from "./SectionTitle";
import Image from "next/image";

const faqs = [
  {
    q: "А малыш не простудится?",
    a: "Нет. Температура воды в бассейне поддерживается на уровне 32-33 °C, а воздуха - 30-32 °C. После занятия можно погреться и спокойно высохнуть в тёплой раздевалке.",
  },
  {
    q: "Как вы чистите воду? Есть ли хлорка?",
    a: "Да, согласно требованиям санитарных норм мы используем гипохлорит натрия высокой очистки, который добавляется в минимальном количестве и не вызывает раздражения. Вода проходит 3 ступени очистки: песчаный фильтр, ультрафиолетовые лампы и дезинфекцию. Фильтрация работает круглосуточно (24/7) с ежедневным частичным обновлением воды.",
  },
  {
    q: "Нужна ли справка для первого занятия?",
    a: "Детям до 1 года нужна только справка от педиатра. Детям от 1 года - справка от педиатра (обновляется каждый год) и анализ на энтеробиоз (действителен 3 месяца). Взрослому на совместные занятия («мама и малыш») также нужен анализ на энтеробиоз.",
  },
  {
    q: "С какого возраста можно начинать?",
    a: "Мы принимаем малышей с 3 месяцев, когда зажила пупочная ранка. Раннее начало помогает сохранить плавательные рефлексы и мягко снимает гипертонус.",
  },
  {
    q: "Как отменить занятие и что делать при болезни ребёнка?",
    a: "Отменить или перенести тренировку можно накануне до 18:00 - при неявке или отмене день в день занятие списывается. Если ребёнок заболел, срок абонемента продлевается на количество дней по справке, а списанное занятие восстанавливается при предъявлении справки.",
  },
  {
    q: "Сколько действует абонемент?",
    a: "Срок действия стандартных абонементов на 4, 8 и 12 занятий составляет 45 дней. Для абонемента на 24 занятия предусмотрен увеличенный срок - 105 дней.",
  },
];

export default function Faq() {
  const [openIdx, setOpenIdx] = useState(null);

  const toggleFaq = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <Container className="py-16 sm:py-20 relative scroll-mt-24" id="faq">
      <div className="grid gap-10 lg:grid-cols-[360px_1fr] lg:gap-14 items-start">
        <div className="lg:sticky lg:top-32">
          <SectionTitle align="left" pretitle="Частые вопросы" title="Вопросы, которые волнуют мам" spacing="mb-6">
            Мы знаем, о чём вы переживаете, и готовы развеять ваши сомнения.
          </SectionTitle>
          <div aria-hidden="true" className="hidden lg:block w-40 h-40 pointer-events-none select-none">
            <Image
              src="/img/sad.webp"
              alt=""
              width={160}
              height={160}
              className="object-contain drop-shadow-lg"
            />
          </div>
        </div>

      <div className="flex flex-col gap-4 relative z-10 min-w-0">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          const panelId = `faq-panel-${idx}`;

          return (
            <motion.div
              key={faq.q}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className={`rounded-3xl border transition-all duration-300 overflow-hidden ${
                isOpen
                  ? "glass-card !border-rose-200 shadow-xl"
                  : "glass-card hover:bg-white hover:shadow-md hover:border-sky-200"
              }`}
            >
              <h3 className="m-0">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFaq(idx)}
                  className="w-full text-left px-6 py-6 sm:px-8 sm:py-7 flex justify-between items-center rounded-3xl"
                >
                  <span
                    className={`text-lg sm:text-xl font-bold transition-colors duration-300 pr-4 ${
                      isOpen ? "text-rose-600" : "text-[#0C1A2E]"
                    }`}
                  >
                    {faq.q}
                  </span>

                  <motion.span
                    aria-hidden="true"
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    className={`shrink-0 flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-300 ${
                      isOpen
                        ? "bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-md shadow-rose-500/25"
                        : "bg-sky-50 text-sky-600"
                    }`}
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                    </svg>
                  </motion.span>
                </button>
              </h3>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-7 sm:px-8 sm:pb-8 pt-0">
                      <div className="w-12 h-1 bg-sky-100 rounded-full mb-4" />
                      <p className="text-lg text-slate-600 leading-relaxed font-medium">
                        {faq.a}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
      </div>
    </Container>
  );
}
