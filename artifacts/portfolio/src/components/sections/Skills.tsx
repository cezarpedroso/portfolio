import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Backend",
    primary: true,
    skills: ["C#", ".NET", "ASP.NET Core", "Entity Framework Core", "Node.js", "Express"],
  },
  {
    title: "Frontend",
    skills: ["React", "TypeScript", "JavaScript", "Blazor", "Tailwind CSS"],
  },
  {
    title: "Databases",
    skills: ["SQL Server", "PostgreSQL", "MySQL", "SQLite"],
  },
  {
    title: "Cloud & DevOps",
    skills: ["Azure", "Docker", "GitHub Actions", "Azure DevOps", "Git"],
  },
  {
    title: "Testing & Security",
    skills: ["xUnit", "Vitest", "Playwright", "Postman", "OAuth 2.0", "Entra ID", "JWT", "RBAC", "Serilog"],
  },
  {
    title: "Additional",
    skills: ["Python", "AWS", "Linux"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 border-t border-border py-16 sm:py-24">
      <img
        src="/skills-greek.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        loading="lazy"
        className="pointer-events-none absolute left-[-19rem] top-1/2 z-0 hidden w-[24rem] -translate-y-1/2 select-none xl:block 2xl:left-[-25rem]"
      />
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.32, ease: "easeOut" }}
        className="relative z-10"
      >
        <h2 className="border-b border-border pb-5 font-serif text-4xl font-semibold text-foreground sm:text-5xl">Skills</h2>

        <dl className="border-b border-border">
          {skillGroups.map((group) => (
            <div key={group.title} className="grid gap-2 border-t border-border py-5 sm:grid-cols-[12rem_1fr] sm:gap-8">
              <dt className="text-lg font-semibold text-foreground">{group.title}</dt>
              <dd className="text-[17px] leading-7 text-muted-foreground">
                {group.skills.join(" · ")}
              </dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  );
}
