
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
    <section id="skills" className="scroll-mt-24 border-t border-border py-12 sm:py-16">
      <div
      >
        <h2 className="border-b border-border pb-5 font-serif text-3xl font-semibold text-foreground">Skills</h2>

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
      </div>
    </section>
  );
}
