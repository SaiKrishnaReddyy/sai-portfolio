import React from "react";

const profile = {
  name: "Sai Krishna Reddy Beluri",
  title: "Software Developer",
  location: "Dallas, Texas",
  email: "your.email@example.com",
  linkedin: "https://www.linkedin.com/in/your-profile",
  github: "https://github.com/your-username",
  resume: "/Sai_Krishna_Reddy_Resume.pdf",
  summary:
    "I build reliable full-stack web applications, automation tools, APIs, and scalable internal systems that solve real business problems."
};

const skills = [
  "React",
  "JavaScript",
  "TypeScript",
  "PHP",
  "C# / .NET",
  "SQL",
  "Elasticsearch",
  "Selenium",
  "API Testing",
  "Postman",
  "Splunk",
  "Git / GitLab",
  "SDLC"
];

const projects = [
  {
    title: "Candidate Profile Settings",
    description:
      "Built configurable candidate profile settings with feature flags, backend persistence, validation handling, audit history, and React UI controls.",
    stack: ["React", "PHP", "SQL", "Feature Flags"],
    accent: "blue"
  },
  {
    title: "ATS Search & Filter Improvements",
    description:
      "Worked on Elasticsearch-backed filters, data mapping, reindexing behavior, and performance improvements for recruiting workflows.",
    stack: ["Elasticsearch", "SQL", "PHP", "React"],
    accent: "cyan"
  },
  {
    title: "Custom Automation Framework",
    description:
      "Created an API and Selenium UI automation framework with a React-based interface and mentored 15–20 SDETs.",
    stack: [".NET", "Selenium", "React", "APIs"],
    accent: "purple"
  }
];

const experience = [
  {
    role: "Software Developer",
    company: "Paycom",
    period: "Mar 2024 – Present",
    description:
      "Developed full-stack ATS features using PHP MVC, React, JavaScript, SQL, internal architecture, Elasticsearch, Git/GitLab, Splunk, and Postman."
  },
  {
    role: "Software Developer",
    company: "Paycom / Artemis Project",
    period: "Jan 2025 – Apr 2025",
    description:
      "Worked on C# and React development, feature delivery, debugging, testing support, and release-ready code."
  },
  {
    role: "Software Developer / Automation Engineer",
    company: "Tata Consultancy Services",
    period: "Jan 2020 – Dec 2021",
    description:
      "Designed and led a custom API + Selenium automation framework using .NET and trained 15–20 SDETs on framework usage."
  }
];

const achievements = [
  {
    icon: "🏆",
    title: "Codeathon 2024 Winner",
    description: "Won first place at Paycom Codeathon 2024."
  },
  {
    icon: "🚀",
    title: "Automation Leadership",
    description: "Built automation tools and mentored multiple SDETs."
  },
  {
    icon: "⭐",
    title: "Full-Stack Ownership",
    description: "Delivered work across frontend, backend, SQL, validation, search, and release workflows."
  }
];

const education = [
  {
    degree: "Master’s / Bachelor’s Degree",
    school: "Your University Name",
    period: "Year – Year",
    description: "Add your major, GPA if strong, relevant coursework, or honors."
  },
  {
    degree: "Previous Education",
    school: "Your Previous College / School",
    period: "Year – Year",
    description: "Add location, specialization, or achievements."
  }
];

function Header() {
  return (
    <header className="nav">
      <a href="#home" className="brand">
        <span>SR</span>
        <strong>Sai Krishna Reddy</strong>
      </a>
      <nav className="navLinks">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#education">Education</a>
        <a href="#contact">Contact</a>
      </nav>
      <a href={profile.resume} className="navButton">Download Resume ↓</a>
    </header>
  );
}

function SectionTitle({ label, title }) {
  return (
    <div className="sectionTitle">
      <p>{label}</p>
      <h2>{title}</h2>
    </div>
  );
}

function App() {
  return (
    <>
      <style>{css}</style>
      <main className="page" id="home">
        <div className="bgOrb orbOne" />
        <div className="bgOrb orbTwo" />
        <div className="gridGlow" />

        <Header />

        <section className="hero container">
          <div className="heroText reveal">
            <div className="pill">👋 Hello, I’m</div>
            <h1>
              Sai Krishna <span>Reddy Beluri</span>
            </h1>
            <h3>{profile.title}</h3>
            <p>{profile.summary}</p>

            <div className="heroActions">
              <a href={profile.resume} className="primaryBtn">Download Resume ↓</a>
              <a href="#contact" className="secondaryBtn">✉ Contact Me</a>
            </div>

            <div className="socials">
              <a href={profile.github}>GitHub</a>
              <a href={profile.linkedin}>LinkedIn</a>
              <a href={`mailto:${profile.email}`}>Email</a>
              <a href="#contact">Dallas</a>
            </div>
          </div>

          <div className="heroVisual reveal delay">
            <div className="orbit orbitOne" />
            <div className="orbit orbitTwo" />
            <div className="avatarRing">
              <div className="avatar">
                <span>SR</span>
              </div>
            </div>
          </div>
        </section>

        <section className="container glass about" id="about">
          <div>
            <SectionTitle label="About Me" title="Passionate about building solutions through code" />
          </div>
          <div className="aboutText">
            <p>
              I’m a Software Developer with experience building full-stack web applications, APIs,
              automation frameworks, and internal tools. I enjoy solving real-world problems with clean,
              efficient, and scalable code.
            </p>
            <p>
              Strong background in React, PHP, JavaScript, .NET/C#, SQL, Elasticsearch, testing,
              debugging, and modern SDLC practices.
            </p>
          </div>

          <div className="statGrid">
            <div className="statCard"><span>💼</span><strong>2+ Years</strong><p>Professional experience</p></div>
            <div className="statCard"><span>📍</span><strong>{profile.location}</strong><p>Current location</p></div>
            <div className="statCard"><span>✉</span><strong>Email</strong><p>{profile.email}</p></div>
            <div className="statCard"><span>🟢</span><strong>Open to Work</strong><p>Software Developer roles</p></div>
          </div>
        </section>

        <section className="container glass" id="skills">
          <SectionTitle label="Tech Stack" title="Technologies I Work With" />
          <div className="skillsGrid">
            {skills.map((skill) => <div className="skill" key={skill}>{skill}</div>)}
          </div>
        </section>

        <section className="container glass" id="projects">
          <div className="sectionTop">
            <SectionTitle label="Featured Projects" title="Some Things I’ve Built" />
            <a href={profile.github} className="smallBtn">View GitHub →</a>
          </div>
          <div className="projectGrid">
            {projects.map((project) => (
              <article className={`projectCard ${project.accent}`} key={project.title}>
                <div className="projectImage">
                  <div className="windowDots"><i /><i /><i /></div>
                  <div className="fakeLines"><span /><span /><span /><span /></div>
                </div>
                <div className="projectBody">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tagList">
                    {project.stack.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="container split" id="experience">
          <div className="glass panel">
            <SectionTitle label="Experience" title="Professional History" />
            <div className="timeline">
              {experience.map((item) => (
                <div className="timelineItem" key={`${item.company}-${item.period}`}>
                  <div className="timelineIcon">💼</div>
                  <div>
                    <h3>{item.role}</h3>
                    <p className="company">{item.company} | {item.period}</p>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass panel">
            <SectionTitle label="Achievements" title="Recognition" />
            <div className="achievementList">
              {achievements.map((item) => (
                <div className="achievement" key={item.title}>
                  <div className="achievementIcon">{item.icon}</div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container glass" id="education">
          <SectionTitle label="Education" title="Academic Background" />
          <div className="educationGrid">
            {education.map((item) => (
              <div className="eduCard" key={item.school}>
                <div className="eduIcon">🎓</div>
                <h3>{item.degree}</h3>
                <strong>{item.school}</strong>
                <p>{item.period}</p>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="container cta" id="contact">
          <div>
            <h2>Let’s build something amazing together</h2>
            <p>I’m open to discussing new opportunities, software engineering roles, and interesting projects.</p>
          </div>
          <a href={`mailto:${profile.email}`} className="primaryBtn">✉ Get In Touch</a>
        </section>

        <footer className="footer container">
          <div className="brand"><span>SR</span></div>
          <p>© 2026 {profile.name}. All rights reserved.</p>
        </footer>
      </main>
    </>
  );
}

const css = `
* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  background: #020617;
  color: #f8fafc;
}

a {
  color: inherit;
  text-decoration: none;
}

.page {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  background:
    radial-gradient(circle at 20% 20%, rgba(59, 130, 246, 0.22), transparent 28%),
    radial-gradient(circle at 80% 15%, rgba(168, 85, 247, 0.2), transparent 30%),
    radial-gradient(circle at 50% 95%, rgba(6, 182, 212, 0.14), transparent 30%),
    #020617;
}

.container {
  width: min(1120px, calc(100% - 40px));
  margin: 0 auto;
}

.bgOrb {
  position: absolute;
  border-radius: 999px;
  filter: blur(60px);
  pointer-events: none;
  opacity: 0.7;
}

.orbOne {
  width: 340px;
  height: 340px;
  background: rgba(37, 99, 235, 0.35);
  top: 80px;
  left: -120px;
}

.orbTwo {
  width: 380px;
  height: 380px;
  background: rgba(147, 51, 234, 0.28);
  top: 120px;
  right: -160px;
}

.gridGlow {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
  background-size: 70px 70px;
  mask-image: linear-gradient(to bottom, black, transparent 80%);
  pointer-events: none;
}

.nav {
  position: sticky;
  top: 0;
  z-index: 50;
  width: min(1120px, calc(100% - 40px));
  margin: 0 auto;
  padding: 18px 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  backdrop-filter: blur(18px);
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand span {
  font-size: 28px;
  font-weight: 950;
  background: linear-gradient(135deg, #22d3ee, #3b82f6, #c084fc);
  -webkit-background-clip: text;
  color: transparent;
}

.brand strong {
  font-size: 15px;
  color: #f8fafc;
}

.navLinks {
  display: flex;
  gap: 28px;
  font-size: 14px;
  color: #cbd5e1;
}

.navLinks a {
  transition: color 0.2s ease;
}

.navLinks a:hover {
  color: #22d3ee;
}

.navButton,
.primaryBtn,
.secondaryBtn,
.smallBtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  font-weight: 800;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.navButton,
.primaryBtn {
  background: linear-gradient(135deg, #06b6d4, #3b82f6 45%, #9333ea);
  color: white;
  box-shadow: 0 16px 45px rgba(59, 130, 246, 0.35);
}

.navButton {
  padding: 12px 18px;
  font-size: 13px;
}

.primaryBtn,
.secondaryBtn {
  padding: 15px 22px;
}

.secondaryBtn,
.smallBtn {
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.06);
  color: #f8fafc;
}

.smallBtn {
  padding: 12px 18px;
  font-size: 14px;
}

.primaryBtn:hover,
.secondaryBtn:hover,
.navButton:hover,
.smallBtn:hover {
  transform: translateY(-3px);
}

.hero {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1fr 0.9fr;
  align-items: center;
  gap: 50px;
  min-height: 640px;
  padding: 55px 0 35px;
}

.pill {
  display: inline-flex;
  padding: 10px 16px;
  border: 1px solid rgba(168, 85, 247, 0.5);
  border-radius: 999px;
  background: rgba(168, 85, 247, 0.12);
  color: #f5d0fe;
  font-weight: 800;
  font-size: 14px;
  margin-bottom: 24px;
}

.hero h1 {
  margin: 0;
  font-size: clamp(48px, 7vw, 76px);
  line-height: 0.96;
  letter-spacing: -0.06em;
}

.hero h1 span {
  display: block;
  background: linear-gradient(135deg, #22d3ee, #3b82f6, #d946ef);
  -webkit-background-clip: text;
  color: transparent;
}

.hero h3 {
  margin: 24px 0 16px;
  color: #22d3ee;
  font-size: 24px;
}

.hero p {
  color: #cbd5e1;
  max-width: 560px;
  line-height: 1.8;
  font-size: 17px;
}

.heroActions {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 30px;
}

.socials {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 24px;
}

.socials a {
  min-width: 88px;
  text-align: center;
  padding: 12px 16px;
  border-radius: 13px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.05);
  color: #dbeafe;
  font-weight: 700;
}

.heroVisual {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 480px;
}

.avatarRing {
  width: min(390px, 82vw);
  height: min(390px, 82vw);
  border-radius: 999px;
  padding: 8px;
  background: conic-gradient(from 180deg, #22d3ee, #3b82f6, #a855f7, #22d3ee);
  box-shadow: 0 0 80px rgba(59, 130, 246, 0.45);
  animation: float 4s ease-in-out infinite;
}

.avatar {
  width: 100%;
  height: 100%;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background:
    radial-gradient(circle at 35% 25%, rgba(255,255,255,0.2), transparent 20%),
    linear-gradient(145deg, rgba(15,23,42,0.95), rgba(67,56,202,0.9));
  border: 10px solid rgba(2, 6, 23, 0.8);
}

.avatar span {
  font-size: 112px;
  font-weight: 950;
  background: linear-gradient(135deg, #fff, #22d3ee, #d946ef);
  -webkit-background-clip: text;
  color: transparent;
}

.orbit {
  position: absolute;
  border: 1px solid rgba(168, 85, 247, 0.7);
  border-radius: 999px;
}

.orbitOne {
  width: 470px;
  height: 220px;
  transform: rotate(-22deg);
}

.orbitTwo {
  width: 430px;
  height: 180px;
  transform: rotate(22deg);
  border-color: rgba(34, 211, 238, 0.4);
}

.glass {
  position: relative;
  z-index: 2;
  margin-top: 18px;
  padding: 34px;
  border-radius: 22px;
  border: 1px solid rgba(255,255,255,0.11);
  background: linear-gradient(145deg, rgba(15,23,42,0.78), rgba(2,6,23,0.62));
  box-shadow: 0 22px 70px rgba(0,0,0,0.32);
  backdrop-filter: blur(18px);
}

.sectionTitle p {
  margin: 0 0 10px;
  color: #c084fc;
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  font-weight: 900;
}

.sectionTitle h2 {
  margin: 0;
  font-size: clamp(28px, 4vw, 36px);
  line-height: 1.15;
}

.sectionTitle h2::after {
  content: "";
  display: block;
  width: 72px;
  height: 4px;
  margin-top: 14px;
  border-radius: 999px;
  background: linear-gradient(90deg, #22d3ee, #9333ea);
}

.about {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 28px;
}

.aboutText p {
  color: #cbd5e1;
  line-height: 1.8;
  margin: 0 0 12px;
}

.statGrid {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-top: 18px;
}

.statCard,
.skill,
.projectCard,
.eduCard {
  border: 1px solid rgba(255,255,255,0.1);
  background: rgba(255,255,255,0.055);
  border-radius: 16px;
  transition: transform 0.22s ease, border-color 0.22s ease, background 0.22s ease;
}

.statCard {
  padding: 22px;
}

.statCard:hover,
.skill:hover,
.projectCard:hover,
.eduCard:hover {
  transform: translateY(-5px);
  border-color: rgba(34, 211, 238, 0.42);
  background: rgba(255,255,255,0.08);
}

.statCard span {
  font-size: 30px;
}

.statCard strong {
  display: block;
  margin-top: 12px;
  font-size: 17px;
}

.statCard p {
  margin: 6px 0 0;
  color: #94a3b8;
  font-size: 14px;
}

.skillsGrid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 14px;
  margin-top: 26px;
}

.skill {
  padding: 16px 12px;
  text-align: center;
  color: #e2e8f0;
  font-weight: 850;
}

.sectionTop {
  display: flex;
  justify-content: space-between;
  align-items: start;
  gap: 20px;
}

.projectGrid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  margin-top: 28px;
}

.projectCard {
  overflow: hidden;
}

.projectImage {
  height: 138px;
  padding: 18px;
  background: linear-gradient(135deg, rgba(34,211,238,0.35), rgba(59,130,246,0.16));
  border-bottom: 1px solid rgba(255,255,255,0.09);
}

.projectCard.purple .projectImage {
  background: linear-gradient(135deg, rgba(168,85,247,0.42), rgba(59,130,246,0.14));
}

.projectCard.cyan .projectImage {
  background: linear-gradient(135deg, rgba(6,182,212,0.42), rgba(14,165,233,0.14));
}

.windowDots {
  display: flex;
  gap: 6px;
  margin-bottom: 18px;
}

.windowDots i {
  width: 10px;
  height: 10px;
  border-radius: 99px;
  background: rgba(255,255,255,0.75);
}

.fakeLines {
  display: grid;
  gap: 10px;
}

.fakeLines span {
  height: 12px;
  border-radius: 99px;
  background: rgba(255,255,255,0.22);
}

.fakeLines span:nth-child(1) { width: 75%; }
.fakeLines span:nth-child(2) { width: 92%; }
.fakeLines span:nth-child(3) { width: 55%; }
.fakeLines span:nth-child(4) { width: 82%; }

.projectBody {
  padding: 20px;
}

.projectBody h3 {
  margin: 0 0 10px;
  font-size: 19px;
}

.projectBody p {
  color: #cbd5e1;
  line-height: 1.7;
  margin: 0;
  font-size: 14px;
}

.tagList {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}

.tagList span {
  padding: 7px 10px;
  border-radius: 9px;
  background: rgba(255,255,255,0.09);
  color: #dbeafe;
  font-size: 12px;
  font-weight: 800;
}

.split {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin-top: 18px;
}

.panel {
  width: 100%;
  margin-top: 0;
}

.timeline,
.achievementList {
  margin-top: 26px;
  display: grid;
  gap: 24px;
}

.timelineItem,
.achievement {
  display: grid;
  grid-template-columns: 54px 1fr;
  gap: 18px;
}

.timelineIcon,
.achievementIcon,
.eduIcon {
  width: 48px;
  height: 48px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, rgba(59,130,246,0.35), rgba(168,85,247,0.35));
  border: 1px solid rgba(255,255,255,0.14);
  box-shadow: 0 0 28px rgba(59,130,246,0.22);
}

.timelineItem h3,
.achievement h3,
.eduCard h3 {
  margin: 0 0 6px;
  font-size: 18px;
}

.timelineItem p,
.achievement p,
.eduCard p {
  margin: 0;
  color: #cbd5e1;
  line-height: 1.7;
}

.company {
  color: #a5b4fc !important;
  font-weight: 800;
  font-size: 14px;
  margin-bottom: 8px !important;
}

.educationGrid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
  margin-top: 26px;
}

.eduCard {
  padding: 24px;
}

.eduCard strong {
  display: block;
  color: #22d3ee;
  margin-bottom: 8px;
}

.eduIcon {
  margin-bottom: 18px;
}

.cta {
  position: relative;
  z-index: 2;
  margin-top: 18px;
  padding: 34px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  border-radius: 20px;
  background: linear-gradient(135deg, rgba(6,182,212,0.88), rgba(59,130,246,0.72), rgba(147,51,234,0.78));
  box-shadow: 0 24px 70px rgba(59,130,246,0.35);
}

.cta h2 {
  margin: 0 0 8px;
  font-size: 30px;
}

.cta p {
  margin: 0;
  color: #e0f2fe;
}

.footer {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 28px 0 40px;
  color: #94a3b8;
}

.reveal {
  animation: reveal 0.8s ease both;
}

.delay {
  animation-delay: 0.15s;
}

@keyframes reveal {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-18px); }
}

@media (max-width: 900px) {
  .navLinks,
  .navButton {
    display: none;
  }

  .hero,
  .about,
  .split,
  .educationGrid {
    grid-template-columns: 1fr;
  }

  .hero {
    min-height: auto;
    padding-top: 70px;
  }

  .heroVisual {
    min-height: 380px;
  }

  .statGrid,
  .projectGrid {
    grid-template-columns: repeat(2, 1fr);
  }

  .skillsGrid {
    grid-template-columns: repeat(3, 1fr);
  }

  .cta {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 620px) {
  .container,
  .nav {
    width: min(100% - 24px, 1120px);
  }

  .hero h1 {
    font-size: 46px;
  }

  .glass,
  .cta {
    padding: 22px;
  }

  .statGrid,
  .projectGrid,
  .skillsGrid {
    grid-template-columns: 1fr;
  }

  .sectionTop {
    flex-direction: column;
  }

  .avatarRing {
    width: 290px;
    height: 290px;
  }

  .avatar span {
    font-size: 80px;
  }

  .orbitOne,
  .orbitTwo {
    width: 330px;
  }
}
`;

export default App;
