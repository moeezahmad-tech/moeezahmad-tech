interface FAQItem {
  question: string;
  answer: string;
  delay: number;
}

const faqs: FAQItem[] = [
  {
    question: "Who is Moeez Ahmad?",
    answer:
      "Moeez Ahmad is a Full-Stack AI Engineer in Lahore, Pakistan. He builds scalable websites, AI-powered tools, and automation systems that help businesses turn ideas into real products. He is a Software Engineer at SolnetInfo, working on WaqtAI and Hisaab AI, and Lead Developer at TechKreative, an 8-member team with 200+ projects. He created Color Magic, and he is now building a gym membership automation system and a school automation system with admissions, admission test, attendance, and online results.",
    delay: 0,
  },
  {
    question: "What does Moeez Ahmad build?",
    answer:
      "Full-stack websites, AI-powered tools, and automation systems, including gym membership automation and school automation with admissions, admission test, attendance, and online results.",
    delay: 100,
  },
  {
    question: "Where is Moeez Ahmad based?",
    answer:
      "Lahore, Pakistan. He studied Software Engineering at UET Lahore and works with clients worldwide through TechKreative.",
    delay: 200,
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="faq-section">
      <div className="section-heading-center" data-aos="fade-up">
        <span className="section-pill-tag">FAQ</span>
        <h2>Frequently Asked Questions</h2>
        <p style={{ maxWidth: "600px", margin: "10px auto 0", color: "var(--text-muted)" }}>
          Quick answers about Moeez Ahmad, his work, and TechKreative.
        </p>
      </div>

      <div className="faq-list">
        {faqs.map((item, i) => (
          <details
            key={item.question}
            className="faq-item"
            open={i === 0}
            data-aos="fade-up"
            data-aos-delay={item.delay}
          >
            <summary>
              <h3>{item.question}</h3>
              <span className="faq-icon" aria-hidden="true">
                <i className="bi bi-plus-lg"></i>
              </span>
            </summary>
            <div className="faq-answer">
              <p>{item.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
