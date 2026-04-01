import React from "react";

const Footer = () => {
  return (
    <footer className="w-full bg-black text-white border-t border-white/10">
      <div className="mx-auto max-w-6xl px-6 md:px-10 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          <div>
            <h3 className="text-lg font-semibold tracking-tight">
              SkyVotes Careers
            </h3>
            <p className="mt-2 text-sm text-white/70 leading-relaxed">
              Verified opportunities for internships and part-time jobs.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-white/90">
              Contact
            </h4>
            <div className="mt-3 space-y-2 text-sm text-white/75">
              <p>
                <a
                  href="tel:+233273610376"
                  className="hover:text-white transition-colors"
                >
                  +233 27 361 0376
                </a>
              </p>
              <p>
                <a
                  href="mailto:skyhighvotes@gmail.com"
                  className="hover:text-white transition-colors"
                >
                  skyhighvotes@gmail.com
                </a>
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-white/90">
              Legal
            </h4>
            <div className="mt-3 text-sm">
              <a
                href="#"
                className="text-white/75 hover:text-white transition-colors"
              >
                Terms and Conditions
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} SkyVotes. All rights reserved.
          </p>
          <p className="text-xs text-white/60">Powered by SkyVotes</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
