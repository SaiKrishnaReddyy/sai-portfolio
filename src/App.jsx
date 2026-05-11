import React from "react";
import { motion } from "framer-motion";

const Card = ({ children, className = "" }) => (
  <div className={className}>{children}</div>
);

const CardContent = ({ children, className = "" }) => (
  <div className={className}>{children}</div>
);

const Button = ({ children, className = "" }) => (
  <span className={className}>{children}</span>
);

const profile = {
  name: "Sai Krishna Reddy Beluri",
  title: "Software Developer",
  location: "Dallas, Texas",
  email: "your.email@example.com",
  linkedin: "https://www.linkedin.com/in/your-profile",
  github: "https://github.com/your-username",
  resume: "/Sai_Krishna_Reddy_Resume.pdf",
  summary:
    "Software Developer experienced in building full-stack web applications, automation frameworks, APIs, and scalable internal tools. Strong background in React, PHP, JavaScript, .NET/C#, SQL, Elasticsearch, Git, and SDLC practices."
};

const workExperience = [
  {
    company: "Paycom",
    role: "Software Developer",
    location: "Dallas, Texas",
    period: "Mar 2024 – Present",
    bullets: [
      "Developed full-stack features for ATS products using PHP MVC, React, JavaScript, SQL, and internal Paycom architecture.",
      "Built candidate profile configuration features, including backend settings, UI controls, validation logic, audit/history mapping, and feature-flagged behavior.",
      "Worked with Elasticsearch filters, SQL query optimization, Git/GitLab workflows, and cross-module collaboration to improve product performance and reliability.",
      "Used debugging and observability tools including Postman, Splunk, browser dev tools, and database query analysis."
    ]
  },
  {
    company: "Paycom / Artemis Project",
    role: "Software Developer",
    location: "Dallas, Texas",
    period: "Jan 2025 – Apr 2025",
    bullets: [
      "Worked on C# and React development for internal applications.",
      "Contributed to feature development, bug fixes, testing support, and release-ready code delivery."
    ]
  },
  {
    company: "Tata Consultancy Services",
    role: "Software Developer / Automation Engineer",
    location: "Hyderabad, India",
    period: "Jan 2020 – Dec 2021",
    bullets: [
      "Designed and led a custom automation framework combining API testing and Selenium UI automation using .NET.",
      "Built a React-based interface for automation workflows and trained 15–20 SDETs on framework usage.",
      "Coordinated cross-module testing, compared JSON API responses, reviewed logs, and supported regression quality efforts."
    ]
  }
];

const achievements = [
  {
    icon: "🏆",
    title: "Codeathon 2024 Winner",
    description:
      "Won first place at Paycom Codeathon 2024 by contributing to an innovative engineering solution."
  },
  {
    icon: "💻",
    title: "Automation Framework Leadership",
    description:
      "Built and mentored teams on a custom API + UI automation framework used by multiple SDETs."
  },
  {
    icon: "🚀",
    title: "Full-Stack ATS Development",
    description:
      "Delivered production features across frontend, backend, SQL, search, validation, and release workflows."
  }
];

const education = [
  {
    school: "Your University Name",
    degree: "Master’s / Bachelor’s Degree",
    period: "Year – Year",
    details: "Add your major, GPA if strong, relevant coursework, or honors."
  },
  {
    school: "Your Previous College / School",
    degree: "Degree / Intermediate / High School",
    period: "Year – Year",
    details: "Add location, specialization, or achievements."
  }
];

const skills = [
  "React",
  "JavaScript",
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
    stack: "React, PHP, SQL, Feature Flags"
  },
  {
    title: "ATS Search & Filter Improvements",
    description:
      "Worked on Elasticsearch-backed filters, data mapping, reindexing behavior, and performance improvements for recruiting workflows.",
    stack: "Elasticsearch, SQL, PHP, React"
  },
  {
    title: "Custom Automation Framework",
    description:
      "Created an automation framework for API and UI regression testing, including a React-based interface and mentoring documentation.",
    stack: ".NET, Selenium, React, APIs"
  }
];

function SectionHeader({ eyebrow, title, description }) {
  return (
    <div className="mb-8">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-2xl text-slate-600">{description}</p>
      )}
    </div>
  );
}

function TimelineItem({ item }) {
  return (
    <Card className="rounded-2xl border border-slate-200 shadow-sm transition hover:shadow-md">
      <CardContent className="p-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
          <div>
            <h3 className="text-xl font-bold text-slate-950">
              {item.role || item.degree}
            </h3>
            <p className="mt-1 font-medium text-slate-700">
              {item.company || item.school}
            </p>
            {item.location && (
              <p className="mt-1 text-sm text-slate-500">{item.location}</p>
            )}
          </div>
          <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
            {item.period}
          </span>
        </div>

        {item.bullets ? (
          <ul className="mt-5 space-y-2 text-slate-600">
            {item.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-slate-400" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-slate-600">{item.details}</p>
        )}
      </CardContent>
    </Card>
  );
}

export default function PortfolioWebsite() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#home" className="text-lg font-bold tracking-tight">
            Sai Krishna
          </a>

          <div className="hidden gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#experience" className="hover:text-slate-950">
              Experience
            </a>
            <a href="#projects" className="hover:text-slate-950">
              Projects
            </a>
            <a href="#education" className="hover:text-slate-950">
              Education
            </a>
            <a href="#achievements" className="hover:text-slate-950">
              Achievements
            </a>
            <a href="#contact" className="hover:text-slate-950">
              Contact
            </a>
          </div>
        </div>
      </nav>

      <section
        id="home"
        className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1.3fr_0.7fr] md:items-center md:py-28"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-4 inline-flex rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600">
            Open to Software Developer opportunities
          </p>

          <h1 className="text-5xl font-black tracking-tight text-slate-950 md:text-7xl">
            Building reliable software that solves real business problems.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button className="rounded-2xl bg-slate-950 px-5 py-4 text-base font-medium text-white">
              <a href={profile.resume}>⬇️ Download Resume</a>
            </Button>

            <Button className="rounded-2xl border border-slate-300 px-5 py-4 text-base font-medium">
              <a href="#contact">📧 Contact Me</a>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Card className="rounded-[2rem] border border-slate-200 shadow-xl">
            <CardContent className="p-8">
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-slate-950 text-4xl font-black text-white">
                SR
              </div>

              <h2 className="mt-6 text-3xl font-bold">{profile.name}</h2>
              <p className="mt-2 text-lg font-medium text-slate-700">
                {profile.title}
              </p>
              <p className="mt-3 flex items-center gap-2 text-slate-500">
                📍 {profile.location}
              </p>

              <div className="mt-6 flex gap-3">
                <a
                  href={profile.github}
                  className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium"
                >
                  GitHub
                </a>
                <a
                  href={profile.linkedin}
                  className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium"
                >
                  LinkedIn
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium"
                >
                  Email
                </a>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-5 py-8 md:grid-cols-4">
          {skills.map((skill) => (
            <div
              key={skill}
              className="rounded-2xl bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-6xl px-5 py-20">
        <SectionHeader
          eyebrow="Professional History"
          title="Work Experience"
          description="A timeline of full-stack development, automation leadership, and production engineering work."
        />

        <div className="space-y-5">
          {workExperience.map((item) => (
            <TimelineItem key={`${item.company}-${item.period}`} item={item} />
          ))}
        </div>
      </section>

      <section id="projects" className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeader
            eyebrow="Selected Work"
            title="Projects"
            description="A few projects that show ownership across frontend, backend, testing, and search workflows."
          />

          <div className="grid gap-5 md:grid-cols-3">
            {projects.map((project) => (
              <Card
                key={project.title}
                className="rounded-2xl border border-white/10 bg-white/5 text-white shadow-none"
              >
                <CardContent className="p-6">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-2xl">
                    💻
                  </div>

                  <h3 className="text-xl font-bold">{project.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    {project.description}
                  </p>
                  <p className="mt-5 text-sm font-semibold text-white/80">
                    {project.stack}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="mx-auto max-w-6xl px-5 py-20">
        <SectionHeader
          eyebrow="Background"
          title="Education"
          description="Add your degree, university, coursework, and academic achievements here."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {education.map((item) => (
            <TimelineItem key={`${item.school}-${item.period}`} item={item} />
          ))}
        </div>
      </section>

      <section
        id="achievements"
        className="border-y border-slate-200 bg-slate-50 py-20"
      >
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeader
            eyebrow="Recognition"
            title="Achievements"
            description="Highlights that show impact, leadership, and technical ownership."
          />

          <div className="grid gap-5 md:grid-cols-3">
            {achievements.map((achievement) => (
              <Card
                key={achievement.title}
                className="rounded-2xl border border-slate-200 shadow-sm"
              >
                <CardContent className="p-6">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-2xl text-white">
                    {achievement.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-950">
                    {achievement.title}
                  </h3>
                  <p className="mt-3 leading-6 text-slate-600">
                    {achievement.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-5 py-20">
        <Card className="rounded-[2rem] border border-slate-200 bg-slate-950 text-white shadow-xl">
          <CardContent className="grid gap-8 p-8 md:grid-cols-[1fr_auto] md:items-center md:p-12">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
                Contact
              </p>
              <h2 className="mt-3 text-4xl font-black tracking-tight">
                Let’s build something useful.
              </h2>
              <p className="mt-4 max-w-2xl text-slate-300">
                I’m available for software developer roles and full-stack
                engineering opportunities.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="rounded-2xl bg-white px-5 py-4 font-medium text-slate-950"
              >
                📧 Email
              </a>

              <a
                href={profile.linkedin}
                className="rounded-2xl border border-white/20 px-5 py-4 font-medium text-white hover:bg-white hover:text-slate-950"
              >
                LinkedIn ↗
              </a>
            </div>
          </CardContent>
        </Card>
      </section>

      <footer className="border-t border-slate-200 px-5 py-8 text-center text-sm text-slate-500">
        © 2026 {profile.name}. All rights reserved.
      </footer>
    </main>
  );
}