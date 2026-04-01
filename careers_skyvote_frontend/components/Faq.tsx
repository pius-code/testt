import React from "react";
import { Bricolage_Grotesque } from "next/font/google";
import QnA from "./QnA";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"] });

const faqs = [
  {
    question: "What is SkyVotes Careers?",
    answer:
      "SkyVotes Careers helps students and early professionals discover verified paid internships and part-time roles that match their skills, interests, and availability.",
  },
  {
    question: "How does placement work?",
    answer:
      "After you submit your application, our team reviews your details and matches you with the most suitable opportunity. Once shortlisted, we contact you with next steps.",
  },
  {
    question: "Are opportunities paid?",
    answer:
      "Yes. We focus on verified opportunities, including paid internships and paid part-time roles, based on current partner openings.",
  },
  {
    question: "How long does review take?",
    answer:
      "Review timelines vary by role and demand, but most applications are screened quickly and updates are shared as soon as a match is available.",
  },
  {
    question: "Who can apply?",
    answer:
      "Students, fresh graduates, and early-career candidates can apply. Eligibility depends on the specific role requirements listed by employers.",
  },
  {
    question: "Will I be contacted after applying?",
    answer:
      "Yes. If your profile matches a role, our team will reach out with placement details, interview guidance, and onboarding instructions.",
  },
];

const Faq = () => {
  return (
    <section
      className="w-full bg-white py-14 md:py-20 px-4 sm:px-6 md:px-10"
      id="faqs"
    >
      <div className="mx-auto max-w-4xl">
        <h2
          className={`${bricolage.className} text-center text-3xl md:text-4xl font-bold text-slate-900`}
        >
          Frequently Asked Questions
        </h2>
        <p className="mt-3 text-center text-slate-600 text-sm md:text-base">
          Quick answers about applications, review, and placement.
        </p>

        <div className="mt-8 md:mt-10 space-y-3 md:space-y-4">
          {faqs.map((item) => (
            <QnA
              key={item.question}
              question={item.question}
              answer={item.answer}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
