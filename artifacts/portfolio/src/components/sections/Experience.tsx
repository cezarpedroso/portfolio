import { motion } from "framer-motion";

type ExperienceHighlight = {
  label: string;
  text: string;
};

type ExperienceEntry = {
  id: string;
  title: string;
  company: string;
  location: string;
  period: string;
  focus: string;
  highlights: ExperienceHighlight[];
};

const experiences: ExperienceEntry[] = [
  {
    id: "001",
    title: "Application Developer Intern",
    company: "Homesteaders Life Company",
    location: "West Des Moines, IA",
    period: "May 2026 - Aug 2026",
    focus: "Claims Correspondence / Backend Services",
    highlights: [
      {
        label: "Backend & APIs",
        text: "Built C# and ASP.NET Core services and REST APIs for a production life-insurance claims correspondence platform, automating workflows and implementing business logic, CRUD operations, and editable email templates.",
      },
      {
        label: "Data",
        text: "Modeled SQL Server data with Entity Framework Core, including relationships, migrations, and queries that support claims processing and correspondence management.",
      },
      {
        label: "Security",
        text: "Secured API endpoints with OAuth 2.0, Microsoft Entra ID, JWT authorization, and role-based access control.",
      },
      {
        label: "Reliability",
        text: "Added xUnit and Postman coverage, investigated production issues, and used Serilog for structured logging and change auditing.",
      },
      {
        label: "Delivery",
        text: "Translated stakeholder requirements into backend features through code reviews, pull requests, and Azure DevOps CI/CD workflows.",
      },
    ],
  },
  {
    id: "002",
    title: "Software Engineer Intern",
    company: "William Penn University",
    location: "Oskaloosa, IA",
    period: "Sep 2025 - Present",
    focus: "Full-Stack Systems / Campus & Municipal Software",
    highlights: [
      {
        label: "Scope",
        text: "Independently developed and maintained four concurrent full-stack applications using React, TypeScript, Express, ASP.NET Core, PostgreSQL, and MySQL.",
      },
      {
        label: "Oskaloosa Police Department",
        text: "Built a citation management system with driver's-license barcode scanning, third-party geocoding, role-based access control, and automated tests using Vitest and Playwright.",
      },
      {
        label: "Scheduling & Enrollment",
        text: "Developed ASP.NET Core and EF Core services for course, professor, and classroom assignments under scheduling constraints, including demand forecasting from enrollment history and GitHub Actions delivery to Azure.",
      },
      {
        label: "52577 Scholarship Foundation",
        text: "Built a scholarship application and review system for students, administrators, and counselors, including approval workflows and academic-performance tracking.",
      },
      {
        label: "University Recruitment",
        text: "Delivered a recruitment platform for prospective students while giving admissions staff and coaches tools to manage profiles, application progress, and decisions.",
      },
    ],
  },
  {
    id: "003",
    title: "Self-Employed Contract Software Engineer",
    company: "Self-Employed",
    location: "Remote",
    period: "Jul 2025 - Present",
    focus: "Custom Software / Industrial Operations",
    highlights: [
      {
        label: "Ownership",
        text: "Delivered custom software and asset-management systems for four mechanical and industrial maintenance companies in Brazil, owning requirements, architecture, testing, cloud delivery, and client support.",
      },
      {
        label: "Operational Improvement",
        text: "Replaced paper workflows with barcode-based asset tracking and preventive-maintenance software for industrial compressors.",
      },
      {
        label: "Full-Stack Delivery",
        text: "Built C#, .NET, React, Blazor, and PostgreSQL applications for inventory, maintenance scheduling, work orders, and reporting.",
      },
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative py-16 sm:py-24">
      <img
        src="/experience-monk.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        loading="lazy"
        className="pointer-events-none absolute right-[-22rem] top-[48%] z-0 hidden w-[24rem] -translate-y-1/2 select-none xl:block 2xl:right-[-29rem]"
      />
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.32, ease: "easeOut" }}
        className="relative z-10"
      >
        <h2 className="border-b border-border pb-5 font-serif text-4xl font-semibold text-foreground sm:text-5xl">
          Experience
        </h2>

        <div>
          {experiences.map((exp) => (
            <article key={exp.id} className="border-b border-border py-9 sm:py-10">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                <div>
                  <h3 className="font-serif text-2xl font-semibold leading-tight text-foreground sm:text-3xl">
                  {exp.title}
                  </h3>
                  <p className="mt-1 text-lg font-semibold text-primary">{exp.company}</p>
                  <p className="mt-1 text-base text-muted-foreground">{exp.location}</p>
                </div>
                <p className="shrink-0 font-mono text-sm uppercase tracking-[0.08em] text-muted-foreground">{exp.period}</p>
              </div>

              <ul className="mt-5 max-w-4xl list-disc space-y-2 pl-5 text-[17px] leading-7 text-muted-foreground marker:text-primary">
                {exp.highlights.map((highlight) => (
                  <li key={highlight.label}>{highlight.text}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
