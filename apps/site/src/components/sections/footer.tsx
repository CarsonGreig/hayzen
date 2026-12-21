import { Link } from "@/lib/router";
import {
  ANALYTICS_PRIVACY_URL,
  CONTRIBUTING_URL,
  LICENSE_URL,
  REPO_URL,
  SECURITY_URL,
  UNIVERSITIES_GUIDE_URL,
  USER_GUIDE_URL,
} from "@/lib/site";
import { HayzenMark, Logo } from "../mark";

const COLS = [
  {
    h: "Pages",
    links: [
      { l: "Downloads", to: "/downloads" },
      { l: "Changelog", to: "/changelog" },
      { l: "MCP & AI", to: "/mcp" },
      { l: "Universities", to: "/universities" },
      { l: "Themes", to: "/themes" },
      { l: "Press kit", to: "/press" },
    ],
  },
  {
    h: "Resources",
    links: [
      { l: "User guide", to: USER_GUIDE_URL },
      { l: "Add your university", to: UNIVERSITIES_GUIDE_URL },
      { l: "Security policy", to: SECURITY_URL },
      { l: "Usage privacy", to: ANALYTICS_PRIVACY_URL },
    ],
  },
  {
    h: "Open Source",
    links: [
      { l: "Send feedback", to: "/feedback" },
      { l: "GitHub repository", to: REPO_URL },
      { l: "Report a bug", to: "/feedback?kind=bug" },
      { l: "Contribute", to: CONTRIBUTING_URL },
      { l: "MIT License", to: LICENSE_URL },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t-[1.5px] border-border bg-black">
      <div className="wrap pt-16 sm:pt-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" aria-label="Hayzen home">
              <Logo />
            </Link>
            <p className="mt-4 max-w-[36ch] text-[15px] leading-relaxed text-muted-foreground">
              A free, open-source, local-first AI workspace for university students. One sign-in
              syncs your semester onto your own disk, never ours.
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              Windows · macOS · Linux · iPad &amp; Phone Companion
            </p>
          </div>

          {COLS.map((c) => (
            <div key={c.h} className="lg:col-span-2 lg:first-of-type:col-start-7">
              <h3 className="eyebrow">{c.h}</h3>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.l}>
                    <Link
                      to={l.to}
                      className="text-[14.5px] text-foreground/80 transition-colors hover:text-foreground"
                    >
                      {l.l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-border py-5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          <span>© {new Date().getFullYear()} Hayzen contributors · MIT Licensed</span>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="transition-colors hover:text-foreground"
          >
            Back to top ↑
          </a>
        </div>
      </div>

      <div
        aria-hidden
        className="wrap flex select-none items-end gap-[2.8vw] overflow-hidden pt-4 text-foreground"
      >
        <HayzenMark className="h-[13vw] max-h-[196px] w-auto translate-y-[6%]" />
        <span className="poster translate-y-[14%] text-[17vw] leading-[0.82] lg:text-[236px]">
          Hayzen
        </span>
      </div>
    </footer>
  );
}
