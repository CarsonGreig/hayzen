const ROWS = [
  { k: "Assignments 1-4", note: "lowest dropped", s: 82.0, w: 20 },
  { k: "Labs 1-6", s: 91.5, w: 15 },
  { k: "Midterm", s: 68.0, w: 25 },
] as const;

const TARGET = 77;
const FINAL_WEIGHT = 40;
const EARNED = ROWS.reduce((acc, r) => acc + (r.s * r.w) / 100, 0);
const NEEDED = ((TARGET - EARNED) / FINAL_WEIGHT) * 100;

export function Computes() {
  return (
    <section id="computes" className="section-pad border-t-[1.5px] border-border">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="eyebrow">Code computes, AI interprets</p>
            <div className="mt-5 card p-8 sm:p-10">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                Needed on final for a B+ (77%)
              </span>
              <div className="poster mt-3 text-[clamp(4.2rem,2.4rem+6.5vw,7.4rem)] leading-none tabular">
                {NEEDED.toFixed(1)}%
              </div>
              <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5 font-mono text-[11px] text-muted-foreground">
                <span className="rounded-md border border-border bg-black px-2.5 py-1 text-foreground/85">
                  simulate_grade()
                </span>
                <span className="rounded-md border border-border bg-black px-2.5 py-1">
                  0 LLM arithmetic
                </span>
                <span className="rounded-md border border-border bg-black px-2.5 py-1">
                  [S:syllabus-comp3005]
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="poster text-[clamp(2.25rem,1.4rem+3.2vw,4.2rem)]">
              The AI never does the math.
            </h2>
            <p className="mt-5 max-w-[54ch] text-[16px] leading-relaxed text-muted-foreground">
              Grades, drop-lowest rules, exam hurdles, CGPA projections, and free study slots are
              computed by tested TypeScript in{" "}
              <code className="font-mono text-[14px] text-foreground">@hayzen/core</code>. The model
              reads the exact result, explains your options, and cites the source document every
              figure came from.
            </p>

            <div className="mt-8 overflow-hidden rounded-2xl border-[1.5px] border-border bg-surface font-mono text-[13px]">
              <div className="flex items-center justify-between border-b border-border bg-black/50 px-5 py-3 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                <span>Deterministic ledger</span>
                <span>Weight · Points</span>
              </div>
              {ROWS.map((r) => (
                <div
                  key={r.k}
                  className="flex items-center gap-3 border-b border-border/80 px-5 py-3"
                >
                  <span className="text-foreground/90">{r.k}</span>
                  {"note" in r && (
                    <span className="rounded border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground">
                      {r.note}
                    </span>
                  )}
                  <span className="ml-auto tabular text-muted-foreground">
                    {r.s.toFixed(1)} × {r.w}%
                  </span>
                  <span className="w-14 text-right tabular text-foreground">
                    {((r.s * r.w) / 100).toFixed(1)}
                  </span>
                </div>
              ))}
              <div className="flex items-center gap-3 border-b border-border/80 px-5 py-3">
                <span className="text-foreground/90">Target B+</span>
                <span className="ml-auto tabular text-muted-foreground">
                  {TARGET.toFixed(1)} − {EARNED.toFixed(1)}
                </span>
                <span className="w-14 text-right tabular text-foreground">
                  {(TARGET - EARNED).toFixed(1)}
                </span>
              </div>
              <div className="flex items-center gap-3 bg-white/[0.03] px-5 py-3.5">
                <span className="font-semibold text-foreground">Final exam needed</span>
                <span className="ml-auto tabular text-muted-foreground">÷ {FINAL_WEIGHT}%</span>
                <span className="w-14 text-right font-semibold tabular text-foreground">
                  {NEEDED.toFixed(1)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
