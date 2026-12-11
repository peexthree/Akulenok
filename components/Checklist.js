import React, { useEffect, useState } from "react";
import Container from "./Container";
import { motion, AnimatePresence, LayoutGroup, useReducedMotion } from "framer-motion";
import { CheckIcon } from "@heroicons/react/24/outline";
import TabPill from "./TabPill";
import clsx from "clsx";

const gymItems = [
  "удобная спортивная одежда и кроссовки / сланцы",
  "бутылка воды",
  "хорошее настроение",
];

const poolUnder3Items = [
  "многоразовые подгузники для плавания (до 3 лет - есть у нас в продаже)",
  "пелёнка (для грудничков)",
  "полотенце (для ребёнка и мамы на занятии «мама и малыш»)",
  "мыло или гель для душа и мочалка",
  "тканевая шапочка (от 1 года обязательно; до года - при длинных волосах)",
  "сланцы (для взрослого и ребёнка)",
  "очки для плавания (по желанию от 2 лет)",
];

const pool3to7Items = [
  "плавки или купальник (для детей старше 3 лет, приученных к горшку)",
  "шапочка для плавания (для ребёнка и взрослого при совместном занятии)",
  "полотенце",
  "мыло или гель для душа и мочалка",
  "сланцы (для взрослого и ребёнка)",
  "очки для плавания (по желанию от 2 лет)",
];

const certificateRules = [
  {
    badge: "До 1 года",
    text: "Справка от педиатра об отсутствии противопоказаний",
  },
  {
    badge: "От 1 года",
    text: "Справка от педиатра (обновляется каждый год) + анализ на энтеробиоз (действителен 3 месяца)",
  },
  {
    badge: "Взрослому",
    text: "Анализ на энтеробиоз (для занятий вместе с малышом)",
  },
];

const centerRules = [
  "Приходить за 10 минут до начала; предварительно сводить ребёнка в туалет или на горшок (мочиться в душевой запрещено)",
  "Обязательно принять душ с мылом и мочалкой без купальника; входить в воду только с тренером и по времени",
  "Отмена занятия - за день до 18:00 (при неявке или отмене день в день занятие списывается с абонемента)",
  "Срок абонемента - 45 дней (24 занятия - 105 дней); при болезни продлевается и списанное занятие восстанавливается по справке",
];

const forbiddenRules = [
  "Приводить болеющего ребёнка",
  "Пользоваться кремами и мазями до воды",
  "Кормить ребёнка прямо перед бассейном",
  "Оставлять ребёнка без присмотра",
  "Бегать на территории центра",
];

const sideTabs = [
  { id: "pool", label: "Бассейн", hint: "Что нужно в воду", tone: "sky" },
  { id: "gym", label: "Зал", hint: "Для сухих тренировок", tone: "rose" },
  { id: "rules", label: "Справки и правила", hint: "Документы и правила", tone: "blend" },
];

const toneClasses = {
  sky: "bg-gradient-to-r from-sky-500 to-cyan-500 shadow-md shadow-sky-500/20",
  rose: "bg-gradient-to-r from-rose-500 to-pink-500 shadow-md shadow-rose-500/25",
  blend: "bg-gradient-to-r from-sky-500 to-rose-500 shadow-md shadow-sky-500/20",
};

const panelTitles = {
  pool: "В бассейн",
  gym: "В зал",
  rules: "Справки и правила",
};

export default function Checklist() {
  const [activeTab, setActiveTab] = useState("pool"); // 'gym' | 'pool' | 'rules'
  const [poolAge, setPoolAge] = useState("under3"); // 'under3' | '3to7'
  const [checked, setChecked] = useState(() => new Set());
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    setChecked(new Set());
  }, [activeTab, poolAge]);

  const activeList =
    activeTab === "pool"
      ? poolAge === "under3"
        ? poolUnder3Items
        : pool3to7Items
      : activeTab === "gym"
        ? gymItems
        : null;
  const activeListKey = activeTab === "pool" ? `pool-${poolAge}` : activeTab;
  const checkedCount = activeList
    ? activeList.filter((_, idx) => checked.has(`${activeListKey}:${idx}`)).length
    : 0;
  const progress = activeList ? Math.round((checkedCount / activeList.length) * 100) : 0;

  const toggleItem = (key) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const renderList = (items, listKey) => (
    <motion.ul
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25 }}
      className="space-y-3 mt-4 text-left w-full"
      aria-label="Список вещей, отмечайте собранное"
    >
      {items.map((item, idx) => {
        const key = `${listKey}:${idx}`;
        const done = checked.has(key);
        return (
          <li key={item}>
            <button
              type="button"
              aria-pressed={done}
              onClick={() => toggleItem(key)}
              className={clsx(
                "flex w-full items-start gap-3.5 px-4 py-3.5 rounded-2xl border text-left transition-all duration-200 active:scale-[0.99] min-h-[44px]",
                done
                  ? "bg-emerald-50/80 border-emerald-200"
                  : "bg-white/85 border-sky-100 hover:border-sky-300 hover:bg-white"
              )}
            >
              <span
                aria-hidden="true"
                className={clsx(
                  "w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-all duration-200",
                  done
                    ? "bg-emerald-500 text-white border-2 border-emerald-500"
                    : "bg-white border-2 border-sky-200 text-transparent"
                )}
              >
                <CheckIcon className="w-4 h-4" strokeWidth={3} />
              </span>
              <span
                className={clsx(
                  "font-medium leading-snug transition-opacity duration-200",
                  done ? "text-slate-400 line-through" : "text-slate-600"
                )}
              >
                {item}
              </span>
            </button>
          </li>
        );
      })}
    </motion.ul>
  );

  return (
    <Container className="py-24 relative">
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/4 w-96 h-96 bg-sky-300/20 rounded-full blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-10 right-1/4 w-80 h-80 bg-rose-300/15 rounded-full blur-3xl pointer-events-none"
      />

      <div className="relative z-10 grid gap-10 lg:grid-cols-[360px_1fr] lg:gap-14 items-stretch">
        {/* Левая колонка: заголовок и навигация разделов */}
        <div className="flex flex-col">
          <span className="badge-pretitle-rose mb-4">Памятка</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#0C1A2E] leading-[1.1] tracking-tight mb-5">
            Что взять на занятие?
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-medium">
            Всё необходимое для плавания можно приобрести в нашем аквацентре. Выберите раздел
            справа и отмечайте, что уже собрано.
          </p>

          {/* Мобильная навигация */}
          <div className="lg:hidden mt-7 flex justify-center">
            <TabPill
              layoutId="checklist-tabs"
              ariaLabel="Выбор раздела памятки"
              size="lg"
              value={activeTab}
              onChange={setActiveTab}
              tabs={sideTabs}
            />
          </div>

          {/* Десктопная навигация */}
          <LayoutGroup id="checklist-side">
            <div className="hidden lg:flex flex-col gap-2 mt-8" role="group" aria-label="Выбор раздела памятки">
              {sideTabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={clsx(
                      "relative w-full flex items-center justify-between gap-3 rounded-2xl px-5 py-4 text-left min-h-[44px] transition-colors duration-200 active:scale-[0.99]",
                      active ? "text-white" : "bg-white/70 backdrop-blur-md text-slate-700 border border-white/90 hover:border-sky-300"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="checklist-side-pill"
                        aria-hidden="true"
                        className={clsx("absolute inset-0 rounded-2xl", toneClasses[tab.tone])}
                        transition={
                          reduceMotion
                            ? { duration: 0.01 }
                            : { type: "spring", stiffness: 380, damping: 30 }
                        }
                      />
                    )}
                    <span className="relative z-10">
                      <span className="block font-extrabold text-base leading-tight">{tab.label}</span>
                      <span className={clsx("block text-xs font-semibold mt-0.5", active ? "text-white/85" : "text-slate-500")}>
                        {tab.hint}
                      </span>
                    </span>
                    <span aria-hidden="true" className={clsx("relative z-10 text-lg leading-none", active ? "text-white" : "text-sky-500")}>
                      →
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <div className="glass-card p-5 mt-6 lg:mt-auto text-sm font-medium text-slate-600 leading-relaxed">
            <span className="font-extrabold text-sky-800">Совет: </span>
            отмечайте пункты прямо в памятке - к занятию ничего не забудется.
          </div>
        </div>

        {/* Правая колонка: стеклянная панель со списком */}
        <div className="glass-card p-6 sm:p-8 flex flex-col h-full">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h3 className="font-display text-2xl font-extrabold text-[#0C1A2E] tracking-tight">
              {panelTitles[activeTab]}
            </h3>
            {activeList && (
              <span
                aria-live="polite"
                className={clsx(
                  "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold",
                  progress === 100
                    ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                    : "bg-sky-50 text-sky-700 border border-sky-200/70"
                )}
              >
                {progress === 100 ? (
                  <>
                    <CheckIcon className="w-4 h-4" strokeWidth={3} aria-hidden="true" />
                    Всё собрано - можно на занятие
                  </>
                ) : (
                  <>Собрано {checkedCount} из {activeList.length}</>
                )}
              </span>
            )}
          </div>

          {activeList && (
            <div
              className="h-2.5 rounded-full bg-sky-100 overflow-hidden mb-5"
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Прогресс собранной сумки"
            >
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-400"
                initial={false}
                animate={{ width: `${progress}%` }}
                transition={reduceMotion ? { duration: 0.01 } : { duration: 0.45, ease: "easeOut" }}
              />
            </div>
          )}

          <AnimatePresence mode="wait">
            {activeTab === "gym" && (
              <motion.div
                key="gym"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full"
              >
                {renderList(gymItems, "gym")}
              </motion.div>
            )}

            {activeTab === "pool" && (
              <motion.div
                key="pool"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full"
              >
                <div className="flex justify-center mb-1">
                  <TabPill
                    layoutId="checklist-age"
                    ariaLabel="Возраст ребёнка"
                    value={poolAge}
                    onChange={setPoolAge}
                    tabs={[
                      { id: "under3", label: "до 3 лет" },
                      { id: "3to7", label: "от 3 до 7 лет" },
                    ]}
                  />
                </div>

                <AnimatePresence mode="wait">
                  {poolAge === "under3" && (
                    <motion.div key="u3" className="w-full">
                      {renderList(poolUnder3Items, "pool-under3")}
                    </motion.div>
                  )}
                  {poolAge === "3to7" && (
                    <motion.div key="37" className="w-full">
                      {renderList(pool3to7Items, "pool-3to7")}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {activeTab === "rules" && (
              <motion.div
                key="rules"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="w-full space-y-5 text-left"
              >
                <div>
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-sky-700 mb-2.5">
                    Какие справки нужны
                  </h3>
                  <div className="grid sm:grid-cols-3 gap-2.5">
                    {certificateRules.map((item) => (
                      <div
                        key={item.badge}
                        className="rounded-2xl bg-white/85 border border-sky-100 p-3.5"
                      >
                        <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-sky-700 bg-sky-100 px-2.5 py-0.5 rounded-full mb-1.5">
                          {item.badge}
                        </span>
                        <p className="text-xs sm:text-sm font-semibold text-slate-700 leading-snug">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-500 mb-2.5">
                    Правила посещения и абонемента
                  </h3>
                  <ul className="space-y-2">
                    {centerRules.map((rule, idx) => (
                      <li
                        key={rule}
                        className="flex items-start gap-3 text-slate-600 text-sm font-medium bg-white/85 px-4 py-2.5 rounded-2xl border border-sky-100"
                      >
                        <span className="w-6 h-6 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center text-xs font-black shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="leading-snug">{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-rose-50/75 border border-rose-200/70 p-4">
                  <div className="text-xs font-extrabold uppercase tracking-widest text-rose-700 mb-2">
                    Запрещается
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {forbiddenRules.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center px-3 py-1 rounded-full bg-white/90 border border-rose-200/70 text-xs font-bold text-rose-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-auto pt-6">
            <div className="rounded-2xl border border-dashed border-sky-200 bg-sky-50/60 px-4 py-3.5 text-sm font-semibold text-sky-800 text-center leading-relaxed">
              Всё необходимое для плавания можно приобрести в нашем аквацентре.
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}
