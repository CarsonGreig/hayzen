import { Architecture } from "@/components/sections/architecture";
import { Computes } from "@/components/sections/computes";
import { Download } from "@/components/sections/download";
import { Faq } from "@/components/sections/faq";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { Ipad } from "@/components/sections/ipad";
import { McpSpotlight } from "@/components/sections/mcp-spotlight";
import { Modes } from "@/components/sections/modes";
import { Nav } from "@/components/sections/nav";
import { Universities } from "@/components/sections/universities";
import { useRoute } from "@/lib/router";
import { ChangelogPage } from "@/pages/changelog";
import { DownloadsPage } from "@/pages/downloads";
import { FeedbackPage } from "@/pages/feedback";
import { McpPage } from "@/pages/mcp";
import { PressPage } from "@/pages/press";
import { ThemesPage } from "@/pages/themes";
import { UniversitiesPage } from "@/pages/universities";

function HomePage() {
  return (
    <>
      <Hero />
      <Modes />
      <Ipad />
      <Computes />
      <McpSpotlight />
      <Architecture />
      <Universities />
      <Download />
      <Faq />
    </>
  );
}

export function App() {
  const route = useRoute();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        {route === "/" && <HomePage />}
        {route === "/downloads" && <DownloadsPage />}
        {route === "/changelog" && <ChangelogPage />}
        {route === "/mcp" && <McpPage />}
        {route === "/universities" && <UniversitiesPage />}
        {route === "/themes" && <ThemesPage />}
        {route === "/press" && <PressPage />}
        {route === "/feedback" && <FeedbackPage />}
      </main>
      <Footer />
    </>
  );
}
