import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Plus } from "lucide-react";
import { ISSUES_URL, UNIVERSITIES, UNIVERSITIES_GUIDE_URL } from "@/lib/site";

const ADAPTERS = [
  {
    name: "Brightspace (D2L)",
    status: "Built-in",
    detail:
      "Courses, assignments, quizzes, submission status, gradebook, announcements, files, and syllabus excerpts.",
  },
  {
    name: "Banner SIS",
    status: "Built-in",
    detail:
      "Weekly timetable, rooms, CRNs, final exam schedules with seat rows, official transcript, CGPA, and holds.",
  },
  {
    name: "uAchieve / Degree Audit",
    status: "Built-in",
    detail: "Requirement blocks, completed credits, and open degree audit progress.",
  },
  {
    name: "Canvas / Moodle / PeopleSoft",
    status: "Contributor-ready",
    detail:
      "Pluggable manifest architecture lets contributors add school URLs and portal adapters without rewriting core sync.",
  },
] as const;

export function UniversitiesPage() {
  const [school, setSchool] = useState("");
  const [lms, setLms] = useState("Brightspace");
  const [sis, setSis] = useState("Banner");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const title = school.trim()
      ? `[University] Add support for ${school.trim()}`
      : "[University] Add support for <your university>";
    const body = [
      `University: ${school.trim() || "<name>"}`,
      `LMS: ${lms}`,
      `Student portal (SIS): ${sis}`,
      notes.trim() ? `\nNotes:\n${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    const url = `${ISSUES_URL}/new?${new URLSearchParams({
      title,
      body,
      labels: "university",
    }).toString()}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="pb-20">
      <section className="pt-14 sm:pt-20">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow">Universities</p>
              <h1 className="poster mt-3 text-[clamp(2.9rem,1.4rem+5.2vw,5.6rem)]">
                One SSO sign-in. Every campus portal.
              </h1>
              <p className="mt-5 max-w-[58ch] text-[17px] leading-relaxed text-muted-foreground">
                Hayzen speaks directly to the LMS, student information system, and degree audit your
                university already runs. No third-party campus APIs and no credentials stored.
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <a
                href={UNIVERSITIES_GUIDE_URL}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                Contributor manifest guide
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </div>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {UNIVERSITIES.map((u) => (
              <div key={u.id} className="card flex flex-col justify-between p-7 sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                      {u.location} · {u.sso}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-2 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-black">
                      Supported
                    </span>
                  </div>
                  <h2 className="poster mt-4 text-[clamp(1.75rem,1.3rem+1.3vw,2.4rem)]">
                    {u.name}
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{u.note}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {u.systems.map((sys) => (
                      <span
                        key={sys}
                        className="rounded-md border border-border bg-black px-2.5 py-1 font-mono text-[11.5px] text-foreground/85"
                      >
                        {sys}
                      </span>
                    ))}
                  </div>

                  <ul className="mt-6 space-y-2.5 border-t border-border pt-5">
                    {u.pulls.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[14.5px] text-foreground/85"
                      >
                        <CheckCircle2
                          className="mt-0.5 size-4 flex-none text-muted-foreground"
                          aria-hidden
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 border-t-[1.5px] border-border pt-14">
            <p className="eyebrow">Platform adapters</p>
            <h2 className="poster mt-3 text-[clamp(2rem,1.4rem+2.2vw,3.1rem)]">
              Shared adapters across schools.
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ADAPTERS.map((a) => (
                <div key={a.name} className="card p-6">
                  <span className="rounded-md border border-border bg-black px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-wider text-muted-foreground">
                    {a.status}
                  </span>
                  <h3 className="mt-4 font-display text-[19px] font-bold tracking-[-0.02em]">
                    {a.name}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                    {a.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 grid gap-10 border-t-[1.5px] border-border pt-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow">Add your school</p>
              <h2 className="poster mt-3 text-[clamp(2rem,1.4rem+2.2vw,3.2rem)]">
                Request your university.
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-muted-foreground">
                This opens a pre-filled GitHub issue with the portals your school uses. Nothing is
                sent anywhere else. If you want to open a PR directly, check{" "}
                <a
                  href={UNIVERSITIES_GUIDE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-foreground underline underline-offset-4"
                >
                  CONTRIBUTING-UNIVERSITIES.md
                </a>
                .
              </p>
            </div>

            <form onSubmit={handleSubmit} className="card space-y-5 p-7 lg:col-span-7">
              <div>
                <label htmlFor="school-name" className="eyebrow block">
                  University name
                </label>
                <input
                  id="school-name"
                  type="text"
                  required
                  value={school}
                  onChange={(e) => setSchool(e.target.value)}
                  placeholder="e.g. University of Waterloo"
                  className="mt-2 h-11 w-full rounded-xl border-[1.5px] border-border bg-black px-3.5 text-[15px] text-foreground placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="school-lms" className="eyebrow block">
                    LMS platform
                  </label>
                  <select
                    id="school-lms"
                    value={lms}
                    onChange={(e) => setLms(e.target.value)}
                    className="mt-2 h-11 w-full rounded-xl border-[1.5px] border-border bg-black px-3.5 text-[15px] text-foreground focus:border-foreground focus:outline-none"
                  >
                    <option value="Brightspace">Brightspace (D2L)</option>
                    <option value="Canvas">Canvas</option>
                    <option value="Moodle">Moodle</option>
                    <option value="Blackboard">Blackboard</option>
                    <option value="Other">Other / not sure</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="school-sis" className="eyebrow block">
                    Student portal (SIS)
                  </label>
                  <select
                    id="school-sis"
                    value={sis}
                    onChange={(e) => setSis(e.target.value)}
                    className="mt-2 h-11 w-full rounded-xl border-[1.5px] border-border bg-black px-3.5 text-[15px] text-foreground focus:border-foreground focus:outline-none"
                  >
                    <option value="Banner">Banner</option>
                    <option value="PeopleSoft / Quest">PeopleSoft</option>
                    <option value="Workday Student">Workday Student</option>
                    <option value="Other">Other / not sure</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="school-notes" className="eyebrow block">
                  Portal URLs or SSO details (optional)
                </label>
                <textarea
                  id="school-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Does one login cover LMS + timetable + degree audit?"
                  className="mt-2 w-full rounded-xl border-[1.5px] border-border bg-black p-3.5 text-[15px] text-foreground placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none"
                />
              </div>

              <button type="submit" className="btn-primary">
                <Plus className="size-4" aria-hidden />
                Open pre-filled GitHub issue
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
