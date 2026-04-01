"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [word, setWord] = useState("cliker");

  const dome = () => {
    setWord("I am now");
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-3 sm:px-6 pt-3 sm:pt-6">
      <div className="mx-auto w-full max-w-4xl bg-[#0e5571]/95 backdrop-blur-3xl border border-blue-300/60 rounded-2xl">
        <div className="flex items-center justify-between px-3 sm:px-4 py-3">
          {/* Logo */}
          <div className="flex items-center gap-2 pl-1">
            <div className="w-8 h-8 bg-[#00A8E8] rounded-lg flex items-center justify-center text-white font-bold text-sm">
              S
            </div>
            <span className="text-white font-semibold text-sm sm:text-base">
              SkyVotes Careers
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="#how"
              className="text-white/75 text-sm hover:text-white transition-colors"
            >
              How it works
            </Link>
            <Link
              href="#faqs"
              className="text-white/75 text-sm hover:text-white transition-colors"
            >
              FAQs
            </Link>
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-2">
            <Link
              href="/track"
              className="text-white/75 text-sm hover:text-white transition-colors px-3"
            >
              Track
            </Link>
            <Link
              href="/apply"
              className="bg-[#00A8E8] hover:bg-[#0096d4] transition-colors text-white text-sm font-semibold px-5 py-2 rounded-xl"
            >
              Start Application
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-white text-sm px-3 py-2 rounded-lg border border-white/20 "
            onClick={dome}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            {open ? "Close" : word}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="md:hidden border-t border-white/10 px-3 overflow-hidden"
            >
              <motion.div
                initial={{ y: -6, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -6, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="flex flex-col gap-2 py-3"
              >
                <Link
                  href="#how"
                  className="text-white/85 text-sm px-2 py-2 rounded-lg hover:bg-white/10"
                  onClick={() => setOpen(false)}
                >
                  How it works
                </Link>
                <Link
                  href="#faqs"
                  className="text-white/85 text-sm px-2 py-2 rounded-lg hover:bg-white/10"
                  onClick={() => setOpen(false)}
                >
                  FAQs
                </Link>
                <Link
                  href="/track"
                  className="text-white/85 text-sm px-2 py-2 rounded-lg hover:bg-white/10"
                  onClick={() => setOpen(false)}
                >
                  Track
                </Link>
                <Link
                  href="/apply"
                  className="bg-[#00A8E8] hover:bg-[#0096d4] transition-colors text-white text-sm font-semibold px-4 py-2 rounded-xl mt-1 text-center"
                  onClick={() => setOpen(false)}
                >
                  Start Application
                </Link>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Header;
