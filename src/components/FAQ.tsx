interface FAQItem {
  question: string;
  answer: string;
  delay: number;
}

const faqs: FAQItem[] = [
  {
    question: "Who is Moeez Ahmad?",
    answer:
      "Moeez Ahmad is a Full-Stack AI Engineer and CEO of TechKreative in Lahore, Pakistan. He builds scalable websites, AI-powered tools, and automation systems that help businesses turn ideas into real products. He is a Software Engineer at SolnetInfo, working on WaqtAI and Hisaab AI, and Co-Founder and CEO of TechKreative, an 8-member team with 200+ projects. He created Color Magic, and he is now building a gym membership automation system and a school automation system with admissions, admission test, attendance, and online results.",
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
    <section id="faq" className="section-block">
      <div className="section-header" data-aos="fade-up">
        <div className="section-kicker">
          <i className="bi bi-question-circle-fill"></i>
          FAQ
        </div>
        <h2 className="section-title">
          Frequently Asked <span>Questions</span>
        </h2>
        <p className="section-subtitle">
          Quick answers about Moeez Ahmad, his work, and TechKreative.
        </p>
      </div>

      <div className="testimonials-grid-modern">
        {faqs.map((item) => (
          <div
            key={item.question}
            className="testimonial-card-modern"
            data-aos="fade-up"
            data-aos-delay={item.delay}
          >
            <div>
              <h3 style={{ marginBottom: "12px", fontSize: "1.05rem", fontWeight: 700 }}>
                Q: {item.question}
              </h3>
              <p className="testimonial-quote" style={{ marginBottom: 0 }}>
                A: {item.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
