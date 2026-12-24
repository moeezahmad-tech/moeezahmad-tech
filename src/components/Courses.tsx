interface CourseItem {
  id: string;
  img: string;
  tag: string;
  badge: string;
  title: string;
  desc: string;
  link: string;
  topics?: string[];
}

const featuredCourse: CourseItem = {
  id: "c1",
  img: "/images/Courses/c1.webp",
  tag: "Programming Logic",
  badge: "Full Course",
  title: "Flowgorithm & Flowchart Logic",
  desc: "Step-by-step visual programming foundation covering Flowgorithm installation, variables, input/output, conditional logic, loops, and algorithm flowcharts for beginners.",
  link: "https://www.youtube.com/playlist?list=PL9BaL-erd42nF08oBiGoByU5zFwerka_T",
  topics: [
    "Installation & Setup",
    "Input, Output & Variables",
    "Assign & Declare Statements",
    "Flowchart Problem Solving",
  ],
};

const subCourses: CourseItem[] = [
  {
    id: "c2",
    img: "/images/Courses/c2.webp",
    tag: "Algorithms",
    badge: "Fundamentals",
    title: "Pseudocode & Logic Building",
    desc: "Learn how to write structured pseudocode, trace logic step by step, and design clean algorithms before coding.",
    link: "https://www.youtube.com/playlist?list=PL9BaL-erd42n4KrLjlV0LurswCr8SRNuQ",
  },
  {
    id: "c3",
    img: "/images/Courses/c3.webp",
    tag: "Backend",
    badge: "Hands-on",
    title: "Node.js & SQLite",
    desc: "Practical backend development with Node.js and SQLite — setting up databases, queries, and server-side workflows.",
    link: "https://www.youtube.com/playlist?list=PL9BaL-erd42l0X0aTAn3t8JcwNRwooDus",
  },
  {
    id: "c4",
    img: "/images/Courses/c4.webp",
    tag: "Version Control",
    badge: "Essential",
    title: "Git & GitHub Mastery",
    desc: "Complete beginner-friendly guide to creating GitHub accounts, initializing repositories, and managing code versions.",
    link: "https://www.youtube.com/playlist?list=PL9BaL-erd42m2q9WzfuvokA7h-RZ53RUw",
  },
  {
    id: "c5",
    img: "/images/Courses/c5.webp",
    tag: "Frontend",
    badge: "Beginners",
    title: "HTML & CSS Beginners Guide",
    desc: "Build your first modern websites from scratch with semantic HTML5 structure and clean CSS3 styling fundamentals.",
    link: "https://www.youtube.com/playlist?list=PL9BaL-erd42mIBAkmqqcYLzMEG9EMjakr",
  },
];

export default function Courses() {
  return (
    <section className="courses-section" data-aos="fade-up">
      <div className="section-heading-center">
        <span className="section-pill-tag">Tutorials &amp; Guides</span>
        <h2>Want to Learn from Me?</h2>
        <p style={{ maxWidth: "620px", margin: "10px auto 0", color: "var(--text-muted)" }}>
          Structured video tutorials, project walkthroughs, and practical developer guides on YouTube.
        </p>
      </div>

      {/* Featured Masterclass Hero Card */}
      <div className="course-featured-hero" data-aos="fade-up" data-aos-delay="100">
        <div className="course-featured-media">
          <img loading="lazy" decoding="async" src={featuredCourse.img} alt={featuredCourse.title} />
          <div className="course-play-overlay">
            <i className="bi bi-play-circle-fill"></i>
          </div>
          <span className="course-badge">{featuredCourse.badge}</span>
        </div>

        <div className="course-featured-content">
          <div className="course-featured-badge-row">
            <span className="course-tag">{featuredCourse.tag}</span>
            <span className="course-level-pill">
              <i className="bi bi-mortarboard-fill"></i> Beginner to Advanced
            </span>
          </div>

          <h3>{featuredCourse.title}</h3>
          <p>{featuredCourse.desc}</p>

          {featuredCourse.topics && (
            <div className="course-topics-list">
              {featuredCourse.topics.map((t) => (
                <span key={t} className="course-topic-item">
                  <i className="bi bi-check2-circle"></i> {t}
                </span>
              ))}
            </div>
          )}

          <div style={{ marginTop: "20px" }}>
            <a
              href={featuredCourse.link}
              target="_blank"
              rel="noopener noreferrer"
              className="course-watch-btn-primary"
            >
              Start Masterclass on YouTube <i className="bi bi-youtube"></i>
            </a>
          </div>
        </div>
      </div>

      {/* 4 Symmetrical Course Cards */}
      <div className="courses-4col-grid">
        {subCourses.map((course, idx) => (
          <div
            key={course.id}
            className="course-card-modern tilt"
            data-aos="pop-up"
            data-aos-delay={150 + idx * 80}
          >
            <div className="course-thumbnail-holder">
              <img loading="lazy" decoding="async" src={course.img} alt={course.title} />
              <div className="course-play-overlay">
                <i className="bi bi-play-circle-fill"></i>
              </div>
              <span className="course-badge">{course.badge}</span>
            </div>

            <div className="course-card-body">
              <div>
                <span className="course-tag">{course.tag}</span>
                <h3>{course.title}</h3>
                <p>{course.desc}</p>
              </div>

              <a
                href={course.link}
                target="_blank"
                rel="noopener noreferrer"
                className="course-watch-btn"
              >
                Watch on YouTube <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Verified YouTube Channel Banner */}
      <div className="youtube-channel-strip" data-aos="fade-up" data-aos-delay="200">
        <div className="yt-strip-left">
          <div className="yt-strip-icon">
            <i className="bi bi-youtube"></i>
          </div>
          <div>
            <span className="yt-strip-eyebrow">YouTube channel</span>
            <h4>
              Moeez Ahmad — <span style={{ whiteSpace: "nowrap" }}>TechKreative
              <span className="verified-badge" title="Verified Creator">
                <i className="bi bi-patch-check-fill"></i>
              </span></span>
            </h4>
            <p>
              Subscribe for in-depth web development tutorials, coding walkthroughs, and practical guides.
            </p>
          </div>
        </div>

        <a
          href="https://www.youtube.com/@moeezahmad.techkreative"
          target="_blank"
          rel="noopener noreferrer"
          className="yt-subscribe-btn"
        >
          <span>Visit Channel</span> <i className="bi bi-box-arrow-up-right"></i>
        </a>
      </div>
    </section>
  );
}
