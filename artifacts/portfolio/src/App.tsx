import { useEffect, type ReactNode } from "react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Work } from "@/components/sections/Work";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";
import NotFound from "@/pages/not-found";
import Blog from "@/pages/blog";
import BlogPostPage from "@/pages/blog-post";
import Editor from "@/pages/editor";

const queryClient = new QueryClient();

const pageDescriptions = {
  home: "Portfolio of Cezar Pedroso, a software engineer building .NET, backend, and full-stack systems.",
  experience: "Professional experience and technical capabilities of software engineer Cezar Pedroso.",
  projects: "Selected software engineering projects by Cezar Pedroso.",
  blog: "Technical notes and essays by software engineer Cezar Pedroso.",
  about: "Biography, background, and interests of software engineer Cezar Pedroso.",
};

function useDocumentMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    meta?.setAttribute("content", description);
  }, [description, title]);
}

function SiteShell({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const target = window.location.hash.slice(1);
      if (target) {
        document.getElementById(target)?.scrollIntoView({ block: "start" });
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location]);

  return (
    <div className="min-h-[100dvh] overflow-x-hidden bg-background text-foreground selection:bg-primary/15 selection:text-primary">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Nav />
      <main id="main-content" className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        {children}
      </main>
      <Footer />
    </div>
  );
}

function HomePage() {
  const [, navigate] = useLocation();
  useDocumentMeta("Cezar Pedroso | Software Engineer", pageDescriptions.home);

  useEffect(() => {
    const legacyRoutes: Record<string, string> = {
      projects: "/projects",
      experience: "/experience",
      skills: "/experience#skills",
      about: "/about",
      contact: "/about#contact",
    };
    const destination = legacyRoutes[window.location.hash.slice(1)];
    if (destination) navigate(destination, { replace: true });
  }, [navigate]);

  return <SiteShell><Hero /></SiteShell>;
}

function ExperiencePage() {
  useDocumentMeta("Experience | Cezar Pedroso", pageDescriptions.experience);
  return (
    <SiteShell>
      <Experience />
      <div className="relative">
        <img
          src="/skills-greek.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          loading="lazy"
          className="pointer-events-none absolute bottom-0 left-[-24rem] z-0 hidden w-[24rem] select-none xl:block 2xl:left-[-29rem]"
        />
        <div className="relative z-10">
          <Skills />
          <Contact />
        </div>
      </div>
    </SiteShell>
  );
}

function ProjectsPage() {
  useDocumentMeta("Projects | Cezar Pedroso", pageDescriptions.projects);
  return (
    <SiteShell>
      <Work />
      <Contact />
    </SiteShell>
  );
}

function BlogPage() {
  useDocumentMeta("Library | Cezar Pedroso", pageDescriptions.blog);
  return (
    <SiteShell>
      <Blog />
    </SiteShell>
  );
}

function BlogEntryPage({ params }: { params: { slug: string } }) {
  return <SiteShell><BlogPostPage slug={params.slug} /></SiteShell>;
}

function EditorPage() {
  useDocumentMeta("Blog Editor | Cezar Pedroso", "Publish and update portfolio blog posts.");
  return <SiteShell><Editor /></SiteShell>;
}

function AboutPage() {
  useDocumentMeta("About | Cezar Pedroso", pageDescriptions.about);
  return (
    <SiteShell>
      <About />
      <Contact />
    </SiteShell>
  );
}

function NotFoundPage() {
  useDocumentMeta("Page Not Found | Cezar Pedroso", "The requested page could not be found.");
  return <SiteShell><NotFound /></SiteShell>;
}

function Router() {
  return (
    <Switch>
      <Route path="/experience" component={ExperiencePage} />
      <Route path="/projects" component={ProjectsPage} />
      <Route path="/editor" component={EditorPage} />
      <Route path="/blog/:slug" component={BlogEntryPage} />
      <Route path="/blog" component={BlogPage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/" component={HomePage} />
      <Route component={NotFoundPage} />
    </Switch>
  );
}

function App() {
  useEffect(() => {
    document.documentElement.classList.remove("dark");
    document.documentElement.style.colorScheme = "light";
    window.localStorage.removeItem("theme");
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
