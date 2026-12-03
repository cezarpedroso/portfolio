import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

type Slide = {
  label: string;
  source: string;
  kind: "image" | "pdf" | "document";
};

type Project = {
  id: string;
  title: string;
  year: string;
  type: string;
  status: string;
  stack: string;
  description: string;
  highlights: string[];
  github?: string;
  live?: string;
  slides: Slide[];
};

const projectMedia = (path: string) =>
  `${import.meta.env.BASE_URL}project-media/${path}`;

const projects: Project[] = [
  {
    id: "001",
    title: "DotDet",
    year: "2026",
    type: "Developer Tooling / Code Analysis",
    status: "Live",
    stack: ".NET 9 / ASP.NET Core / Roslyn / React / TypeScript",
    description:
      "A production-readiness analysis workbench that turns static findings from ASP.NET Core solutions into evidence-backed engineering guidance.",
    highlights: [
      "Analyzes architecture boundaries, dependency injection, EF Core migrations, security and configuration, and API readiness with confidence-aware scoring.",
      "Connects findings to source evidence, rule logic, Microsoft guidance, and practical remediation through a Code Explorer, Architecture Map, and Engineering Guide.",
      "Supports ZIP and GitHub repository analysis, scoped suppressions, saved history, and sanitized JSON, Markdown, and printable HTML reports.",
    ],
    github: "https://github.com/cezarpedroso/dotdet",
    live: "https://dotdet.vercel.app/",
    slides: [
      {
        label: "Product Home",
        source: projectMedia("dotdet/home.png"),
        kind: "image",
      },
      {
        label: "Analysis Dashboard",
        source: projectMedia("dotdet/dashboard.png"),
        kind: "image",
      },
      {
        label: "Readiness Overview",
        source: projectMedia("dotdet/overview.png"),
        kind: "image",
      },
      {
        label: "Findings Workspace",
        source: projectMedia("dotdet/findings.png"),
        kind: "image",
      },
      {
        label: "Code Explorer",
        source: projectMedia("dotdet/code-explorer.png"),
        kind: "image",
      },
      {
        label: "Production Readiness Report (PDF)",
        source: projectMedia("dotdet/production-readiness-report.pdf"),
        kind: "pdf",
      },
      {
        label: "Interactive Readiness Report",
        source: projectMedia("dotdet/production-readiness-report.html"),
        kind: "document",
      },
    ],
  },
  {
    id: "002",
    title: "QuoteAI",
    year: "2026",
    type: "AI-Powered Procurement",
    status: "Live",
    stack: "Next.js / React / TypeScript / Supabase / PostgreSQL / OpenRouter",
    description:
      "A procurement workspace for structuring requests, collecting supplier quotations, and turning unstructured commercial terms into reviewable decision data.",
    highlights: [
      "Uses OpenRouter-powered extraction and Zod validation to identify product details, prices, delivery terms, and payment terms while keeping users in control of review and corrections before saving.",
      "Structures requests with line items, quantities, units, specifications, and reference currencies so supplier submissions can be compared against the same purchasing scope.",
      "Calculates comparable costs, surfaces missing information, and ranks quotations with configurable weights for price, delivery time, and completeness.",
    ],
    github: "https://github.com/cezarpedroso/QuoteAI",
    live: "https://quote-ai-iota.vercel.app/",
    slides: [
      {
        label: "Secure Sign In",
        source: projectMedia("quote-ai/sign-in.png"),
        kind: "image",
      },
      {
        label: "Create a Quotation Request",
        source: projectMedia("quote-ai/new-request.png"),
        kind: "image",
      },
      {
        label: "Supplier Comparison",
        source: projectMedia("quote-ai/supplier-comparison.png"),
        kind: "image",
      },
    ],
  },
  {
    id: "005",
    title: "SQL Schema Architect",
    year: "2023",
    type: "Developer Tooling",
    status: "Live",
    stack: "C# / .NET / SQL / EF Core / Blazor",
    description:
      "A developer tool that converts SQL database definitions into a clean, production-ready Entity Framework Core foundation.",
    highlights: [
      "Parses SQL schemas to identify tables, relationships, constraints, keys, and data types.",
      "Generates entity models, a DbContext, Fluent API configurations, DTOs, and CRUD controller scaffolding.",
      "Reduces repetitive backend setup while giving teams a consistent, maintainable starting architecture.",
    ],
    github: "https://github.com/cezarpedroso/SchemaArchitect",
    live: "https://schemarchitect.azurewebsites.net/",
    slides: [
      {
        label: "Product Home",
        source: projectMedia("schema-architect/home.png"),
        kind: "image",
      },
      {
        label: "Schema Upload",
        source: projectMedia("schema-architect/schema-upload.png"),
        kind: "image",
      },
      {
        label: "Interactive Schema Explorer",
        source: projectMedia("schema-architect/schema-explorer.png"),
        kind: "image",
      },
      {
        label: "Schema Health",
        source: projectMedia("schema-architect/schema-health.png"),
        kind: "image",
      },
      {
        label: "Relationship Map",
        source: projectMedia("schema-architect/relationships.png"),
        kind: "image",
      },
      {
        label: "Generated Code",
        source: projectMedia("schema-architect/generated-code.png"),
        kind: "image",
      },
    ],
  },
  {
    id: "004",
    title: "Document Approval System",
    year: "2026",
    type: "Document Governance / Workflow",
    status: "Source Available",
    stack: ".NET 9 / ASP.NET Core / EF Core / React / TypeScript",
    description:
      "A controlled-document workflow designed to preserve decision integrity across drafting, review, approval, publication, and audit.",
    highlights: [
      "Enforces department-scoped Author, Reviewer, Approver, and Administrator roles through server-side authorization and an explicit workflow state machine.",
      "Preserves immutable version history, pins the exact approved version, and uses optimistic concurrency to prevent silent conflicts during edits and decisions.",
      "Combines reviewer and approver queues with a searchable administrative audit trail, Microsoft Entra ID integration, and security-focused unit and integration tests.",
    ],
    github: "https://github.com/cezarpedroso/Document-Approval-System",
    slides: [
      {
        label: "Workspace Overview",
        source: projectMedia("document-approval-system/workspace-overview.png"),
        kind: "image",
      },
      {
        label: "Create Document",
        source: projectMedia("document-approval-system/create-document.png"),
        kind: "image",
      },
      {
        label: "Review Queue",
        source: projectMedia("document-approval-system/review-queue.png"),
        kind: "image",
      },
      {
        label: "Approval Queue",
        source: projectMedia("document-approval-system/approval-queue.png"),
        kind: "image",
      },
      {
        label: "Administrative Audit Log",
        source: projectMedia("document-approval-system/audit-log.png"),
        kind: "image",
      },
    ],
  },
  {
    id: "003",
    title: "WPU Residence Life Management Portal",
    year: "2026",
    type: "Residence Life / Operations",
    status: "Deployed Internally",
    stack: "React / TypeScript / ASP.NET Core / EF Core / Azure",
    description:
      "A residence life operations portal deployed to 25+ active staff users for schedules, resident records, room checks, sweeps, incident reports, and PDF exports.",
    highlights: [
      "Replaced manual forms and duplicate entry with structured workflows for day-to-day residence life operations.",
      "Implemented Microsoft Entra ID sign-in and role-based access so staff only see assigned hall data and authorized functions.",
      "Covered scheduling, authentication, and resident-management logic with xUnit and delivered updates to Azure Web App through GitHub Actions.",
    ],
    github: "https://github.com/cezarpedroso/eltse-hall",
    slides: [
      {
        label: "Portal Login",
        source: projectMedia("wpu-residence-life/portal-login.png"),
        kind: "image",
      },
      {
        label: "Residence Life Home",
        source: projectMedia("wpu-residence-life/portal-home.png"),
        kind: "image",
      },
      {
        label: "Room Check Workflow",
        source: projectMedia("wpu-residence-life/dorm-check.png"),
        kind: "image",
      },
      {
        label: "Incident Report Workflow",
        source: projectMedia("wpu-residence-life/incident-report.png"),
        kind: "image",
      },
    ],
  },
  {
    id: "006",
    title: "Citation Management System",
    year: "2025",
    type: "Internal Systems",
    status: "Internal System",
    stack: "React / TypeScript / Express / PostgreSQL",
    description:
      "A PostgreSQL-backed municipal workflow that moves citation issuance, administration, and citizen responses online for the City of Oskaloosa.",
    highlights: [
      "Added driver's-license barcode scanning and third-party geocoding to reduce manual entry for driver and location data.",
      "Separates officer, administrator, and citizen workflows with role-based access control, citation search, and online response paths.",
      "Supports infraction management, media uploads, printable citations, analytics, and audit logs for operational accountability.",
    ],
    slides: [
      {
        label: "Public Citation Search",
        source: projectMedia("citation-management-system/public-search.jpg"),
        kind: "image",
      },
      {
        label: "Administrative Dashboard",
        source: projectMedia("citation-management-system/dashboard.jpg"),
        kind: "image",
      },
      {
        label: "Citation Detail",
        source: projectMedia("citation-management-system/citation-detail.jpg"),
        kind: "image",
      },
      {
        label: "Printable Citation",
        source: projectMedia(
          "citation-management-system/printable-citation.png",
        ),
        kind: "image",
      },
    ],
  },
];

const projectsInDisplayOrder = [...projects].sort((a, b) =>
  a.id.localeCompare(b.id),
);

function ProjectCarousel({
  slides,
  onClose,
}: {
  slides: Slide[];
  onClose: () => void;
}) {
  const [current, setCurrent] = useState(0);
  const slide = slides[current];

  const prev = () => setCurrent((c) => (c === 0 ? slides.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === slides.length - 1 ? 0 : c + 1));

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="overflow-hidden"
    >
      <div className="mt-8 border border-border bg-card">
        <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 sm:px-5">
          <span className="font-mono text-sm tracking-[0.08em] text-muted-foreground uppercase">
            {String(current + 1).padStart(2, "0")} /{" "}
            {String(slides.length).padStart(2, "0")} · {slide.label}
          </span>
          <div className="flex items-center gap-3">
            {slide.kind !== "image" && (
              <a
                href={slide.source}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-sm font-semibold"
              >
                Open {slide.kind === "pdf" ? "PDF" : "Report"}
              </a>
            )}
            <button
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close preview"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          className={`relative bg-background/60 overflow-hidden ${
            slide.kind === "image"
              ? "aspect-[16/10]"
              : "h-[70vh] min-h-[32rem] max-h-[52rem]"
          }`}
        >
          {slide.kind === "image" ? (
            <img
              src={slide.source}
              alt={slide.label}
              className="w-full h-full object-contain object-center"
              loading="lazy"
            />
          ) : (
            <iframe
              key={slide.source}
              src={
                slide.kind === "pdf"
                  ? `${slide.source}#page=1&view=FitH&toolbar=1&navpanes=0`
                  : slide.source
              }
              title={slide.label}
              className="w-full h-full border-0 bg-white"
              loading="lazy"
              sandbox={slide.kind === "document" ? "" : undefined}
            />
          )}
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-border px-4 py-3 sm:px-5">
          <button type="button" onClick={prev} className="editorial-link text-sm font-semibold">Previous</button>
          <div className="flex justify-center gap-2" aria-label="Choose preview image">
            {slides.map((item, i) => (
              <button
                key={item.label}
                onClick={() => setCurrent(i)}
                className={`h-2 w-2 border transition-colors ${i === current ? "border-primary bg-primary" : "border-border bg-transparent"}`}
                aria-label={`Show ${item.label}`}
                aria-current={i === current ? "true" : undefined}
              />
            ))}
          </div>
          <button type="button" onClick={next} className="editorial-link text-sm font-semibold">Next</button>
        </div>
      </div>
    </motion.div>
  );
}

export function Work() {
  const [openCarousel, setOpenCarousel] = useState<string | null>(null);

  const toggleCarousel = (id: string) => {
    setOpenCarousel((prev) => (prev === id ? null : id));
  };

  return (
    <section id="projects" className="relative py-16 sm:py-24">
      <div className="pointer-events-none absolute left-1/2 top-0 z-0 hidden h-[28rem] w-screen -translate-x-1/2 overflow-hidden xl:block" aria-hidden="true">
        <img
          src="/projects-corner-figure.png"
          alt=""
          draggable={false}
          className="absolute right-0 top-0 w-[27rem] translate-x-[10%] select-none drop-shadow-[0_12px_9px_rgba(45,34,28,0.18)]"
        />
      </div>
      <img
        src="/projects-musician.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        loading="lazy"
        className="pointer-events-none absolute left-[-19rem] top-[54%] z-0 hidden w-[20rem] -translate-y-1/2 -scale-x-100 select-none xl:block 2xl:left-[-25rem]"
      />
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.32, ease: "easeOut" }}
        className="relative z-10"
      >
        <h2 className="mb-12 border-b border-border pb-5 font-serif text-4xl font-semibold text-foreground sm:text-5xl">Projects</h2>

        <div>
          {projectsInDisplayOrder.map((project) => (
            <article key={project.id} className="border-b border-border py-10 sm:py-14">
              <div className="grid gap-8 lg:grid-cols-[15rem_1fr] lg:gap-12">
                <aside>
                  <p className="metadata-label">{project.type}</p>
                  <dl className="mt-6 space-y-4 text-sm">
                    <div>
                      <dt className="text-muted-foreground">Year</dt>
                      <dd className="mt-1 font-semibold text-foreground">{project.year}</dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Status</dt>
                      <dd className="mt-1 font-semibold text-foreground">{project.status}</dd>
                    </div>
                  </dl>
                </aside>

                <div>
                  {project.slides.length > 0 ? (
                    <button
                      onClick={() => toggleCarousel(project.id)}
                      className="group w-full text-left"
                      aria-expanded={openCarousel === project.id}
                    >
                      <h3 className="font-serif text-4xl font-semibold leading-tight text-foreground transition-colors group-hover:text-primary sm:text-5xl">
                        {project.title}
                      </h3>
                      <span className="mt-3 inline-block border-b border-primary/40 pb-1 text-sm font-semibold text-primary">
                        {openCarousel === project.id ? "Close preview" : "Open project preview"}
                      </span>
                    </button>
                  ) : (
                    <h3 className="font-serif text-4xl font-semibold leading-tight text-foreground sm:text-5xl">{project.title}</h3>
                  )}

                  <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">{project.description}</p>
                  <p className="mt-5 font-mono text-sm leading-7 text-foreground/70">{project.stack.replaceAll(" / ", " · ")}</p>

                  <ul className="mt-7 max-w-3xl space-y-3 border-t border-border pt-6">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="grid grid-cols-[.75rem_1fr] gap-3 text-base leading-7 text-muted-foreground">
                        <span className="mt-[.7rem] h-1.5 w-1.5 bg-secondary" aria-hidden="true" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {(project.live || project.github) && (
                    <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-base font-semibold">
                      {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="editorial-link">Live site</a>}
                      {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="editorial-link">GitHub repository</a>}
                    </div>
                  )}

                  <AnimatePresence>
                    {openCarousel === project.id && (
                      <ProjectCarousel slides={project.slides} onClose={() => setOpenCarousel(null)} />
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
