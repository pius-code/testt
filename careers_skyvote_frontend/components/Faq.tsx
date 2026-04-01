import React from "react";
import QnA from "./QnA";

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
    <section style={{ paddingBottom: 16 }} id="faqs">
      {/* Window title bar */}
      <div className="win-titlebar">
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div
            style={{
              width: 14,
              height: 14,
              background: "#ffaa00",
              border: "1px solid #aa6600",
              borderRadius: 2,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 9,
              color: "#000",
              fontWeight: "bold",
            }}
          >
            ?
          </div>
          <span>Help — Frequently Asked Questions</span>
        </div>
        <div style={{ display: "flex", gap: 2 }}>
          <span className="win-titlebar-btn">_</span>
          <span className="win-titlebar-btn">□</span>
          <span className="win-titlebar-btn" style={{ background: "#cc0000", color: "#fff" }}>✕</span>
        </div>
      </div>

      <div className="win-panel" style={{ borderTop: "none", padding: "12px 8px" }}>
        <div className="win-inset" style={{ padding: "10px 16px", background: "#fff", marginBottom: 12 }}>
          <h2
            style={{
              fontSize: 18,
              fontWeight: "bold",
              color: "#000080",
              borderBottom: "1px solid #808080",
              paddingBottom: 4,
              marginBottom: 6,
              fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
            }}
          >
            Frequently Asked Questions
          </h2>
          <p style={{ fontSize: 11, color: "#333" }}>
            Quick answers about applications, review, and placement.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {faqs.map((item) => (
            <QnA key={item.question} question={item.question} answer={item.answer} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
