import { ArrowRight, Palette } from "lucide-react";
import { Link } from "@/lib/router";
import { UNIVERSITIES } from "@/lib/site";

export function Universities() {
  return (
    <section id="universities" className="paper-band section-pad border-t-[1.5px] border-border">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="eyebrow">Universities</p>
            <h2 className="poster mt-3 text-[clamp(2.25rem,1.4rem+3.2vw,4.1rem)]">
              Carleton and uOttawa today. <span className="text-muted-foreground">Yours next.</span>
            </h2>
            <p className="mt-5 text-[16px] leading-relaxed text-muted-foreground">
              Hayzen speaks to the platforms universities already run. Adding a school is a short
              manifest in TypeScript, not a rewrite. If your school uses Brightspace or Banner, most
              of the adapters already exist.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/universities" className="btn-ghost">
                Supported schools &amp; request yours
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {UNIVERSITIES.map((u) => (
                <div key={u.id} className="card flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                        {u.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-foreground">
                        <span className="size-1.5 rounded-full bg-foreground" />
                        Live
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-[22px] font-bold tracking-[-0.02em]">
                      {u.name}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                      {u.note}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border pt-4">
                    {u.systems.map((sys) => (
                      <span
                        key={sys}
                        className="rounded-md border border-border bg-black px-2 py-0.5 font-mono text-[11px] text-foreground/80"
                      >
                        {sys}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="card flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3.5">
                <div className="flex size-10 flex-none items-center justify-center rounded-xl border border-border bg-black">
                  <Palette className="size-4 text-foreground" aria-hidden />
                </div>
                <div>
                  <h3 className="font-display text-[18px] font-bold tracking-[-0.02em]">
                    Make it yours with 7 palettes &amp; 17 themes
                  </h3>
                  <p className="mt-1 text-[14px] text-muted-foreground">
                    Browse offline-ready{" "}
                    <code className="font-mono text-[12.5px]">.hayzen-theme.json</code> packs from
                    Ruled Notebook to CRT Phosphor on the dedicated Themes page.
                  </p>
                </div>
              </div>
              <Link to="/themes" className="btn-ghost shrink-0">
                Browse themes
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
