"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

type QnAProps = {
  question: string;
  answer: string;
};

const QnA = ({ question, answer }: QnAProps) => {
  const [open, setOpen] = useState(false);

  return (
    <article className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between gap-4 px-4 md:px-5 py-4 text-left"
        aria-expanded={open}
      >
        <h3 className="text-sm md:text-base font-semibold text-slate-900">
          {question}
        </h3>
        <ChevronDown
          className={`h-5 w-5 text-slate-600 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <p className="px-4 md:px-5 pb-4 md:pb-5 text-sm md:text-base leading-relaxed text-slate-700">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
};

export default QnA;
