import React, { memo } from "react";
import clsx from "clsx";
import { motion } from "framer-motion";

const SectionTitle = (props) => {
  const isLeft = props.align === "left";

  const wrapperClasses = clsx(
    "flex w-full flex-col relative z-10",
    props.spacing || "mb-12",
    { "items-center text-center mx-auto": !isLeft },
    { "items-start text-left": isLeft },
    props.className
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={wrapperClasses}
    >
      {props.pretitle && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className={props.pretitleVariant === "rose" ? "badge-pretitle-rose mb-4" : "badge-pretitle mb-4"}
        >
          {props.pretitle}
        </motion.div>
      )}

      {props.title && (
        <h2
          className={clsx(
            "max-w-3xl mt-2 font-extrabold leading-[1.1] tracking-tight text-[#0C1A2E] text-balance",
            props.compact ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl"
          )}
        >
          {props.title}
        </h2>
      )}

      {props.children && (
        <div className="max-w-2xl py-4 text-lg sm:text-xl font-medium leading-relaxed text-slate-600 text-balance">
          {props.children}
        </div>
      )}
    </motion.div>
  );
};

// 2. Указываем displayName для отладки (Next.js это любит)
SectionTitle.displayName = "SectionTitle";

// 3. Экспортируем мемоизированную версию
const MemoizedSectionTitle = memo(SectionTitle);
export default MemoizedSectionTitle;
