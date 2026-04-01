import React from "react";
import { Bricolage_Grotesque } from "next/font/google";
import Image from "next/image";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"] });

const steps = [
  {
    step: "01",
    title: "Start Your Application",
    description:
      "Fill in the required form with your academic details, interests, preferred roles, and availability.",
  },
  {
    step: "02",
    title: "Review & Match",
    description:
      "Our team reviews your profile and finds the best-fit internship or part-time opportunity based on the information you provided.",
  },
  {
    step: "03",
    title: "Get Contacted",
    description:
      "Once a suitable placement is found, our team reaches out with the next steps and guides you through onboarding.",
  },
];

const Sec3 = () => {
  return (
    <section
      className="w-full px-6 md:px-10 lg:px-16 relative z-10 overflow-hidden pt-24 min-h-screen"
      id="how"
    >
      <div className="mx-auto max-w-6xl">
        <Image
          src="/blob.svg"
          alt="How it works"
          width={600}
          height={400}
          className="absolute bottom-10 w-full z-0 left-0  object-cover"
        />
        <h2
          className={`${bricolage.className} text-center text-4xl md:text-5xl font-bold text-slate-900 relative z-10`}
        >
          How it works
        </h2>
        <p className="mt-4 text-center text-slate-600 max-w-2xl mx-auto relative z-10">
          Simple process. You apply, we review, we match, and we contact you
          with your placement details.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 z-10 relative ">
          {steps.map((item) => (
            <article
              key={item.step}
              className="rounded-xl border  p-6 bg-white/30 backdrop-blur-3xl"
            >
              <p className="text-sm font-semibold text-blue-700">
                Step {item.step}
              </p>
              <h3 className="mt-2 text-xl font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Sec3;
