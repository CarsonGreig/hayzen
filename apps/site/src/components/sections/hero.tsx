import { ArrowUpRight } from "lucide-react";
import peeker from "@/assets/mascot/peeker.webp";
import plan from "@/assets/shots/plan.webp";
import { DownloadPicker } from "@/components/download-picker";
import { PROVIDERS } from "@/lib/providers";
import { useReleases } from "@/lib/release";
import { Link } from "@/lib/router";

export function Hero() {
  const { latestStable } = useReleases();

  return (
    <section id="top" className="relative pt-12 sm:pt-16 lg:pt-20">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Link
              to="/changelog"
              className="inline-flex animate-rise items-center gap-2.5 rounded-lg border-[1.5px] border-border bg-surface py-1 pl-1.5 pr-3 text-[13px] text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
            >
              <span className="rounded-md bg-foreground px-2 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-black">
                {latestStable?.tag ?? "v2.0.0-alpha"}
              </span>
              <span>Free, local-first, MIT open source</span>
              <ArrowUpRight className="size-3.5 text-foreground/60" aria-hidden />
            </Link>

            <h1 className="poster mt-6 animate-rise text-[clamp(3.1rem,1.4rem+5.8vw,6.3rem)] [animation-delay:60ms]">
              Your university life,
              <br />
              <span className="marker">understood.</span>
            </h1>

            <p className="mt-6 max-w-[54ch] animate-rise text-[clamp(1.05rem,0.98rem+0.3vw,1.22rem)] leading-relaxed text-muted-foreground [animation-delay:120ms]">
              One university sign-in syncs your courses, grades, timetable, exams, and degree audit
              into SQLite on your own laptop. Then the AI you already use plans around them with
              tested math and verified citations.
            </p>

            <div className="mt-8 animate-rise [animation-delay:180ms]">
              <DownloadPicker />
            </div>
          </div>

          <div className="animate-rise border-t-[1.5px] border-border pt-6 [animation-delay:220ms] lg:col-span-4 lg:border-l-[1.5px] lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="eyebrow">Works with the AI you already use</p>
            <ul className="mt-4 flex flex-wrap items-center gap-4">
              {PROVIDERS.map((p) => (
                <li
                  key={p.name}
                  title={p.name}
                  className="flex size-9 items-center justify-center rounded-lg border border-border bg-surface text-foreground/85"
                >
                  <span className="size-4" dangerouslySetInnerHTML={{ __html: p.svg }} />
                </li>
              ))}
            </ul>
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-5 text-[13.5px]">
              <div>
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">
                  Storage
                </dt>
                <dd className="mt-1 font-medium text-foreground">Local SQLite</dd>
              </div>
              <div>
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">
                  Idle sync RAM
                </dt>
                <dd className="mt-1 font-medium text-foreground tabular">0 MB</dd>
              </div>
              <div>
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">
                  Accounts needed
                </dt>
                <dd className="mt-1 font-medium text-foreground">Zero</dd>
              </div>
              <div>
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">
                  Price
                </dt>
                <dd className="mt-1 font-medium text-foreground">$0 forever</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="relative mt-16 animate-rise [animation-delay:280ms] sm:mt-24">
          <img
            src={peeker}
            alt=""
            width={256}
            height={256}
            className="mascot absolute -top-[92px] right-[7%] z-10 w-24 sm:-top-[132px] sm:w-[144px]"
          />
          <img
            src={plan}
            width={1440}
            height={900}
            className="shot relative"
            alt="Hayzen's Plan workspace: next class in one sentence, today and tomorrow timeline, and Inbox changes waiting for approval."
          />
        </div>
      </div>
    </section>
  );
}
