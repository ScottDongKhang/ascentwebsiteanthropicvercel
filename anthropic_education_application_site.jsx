export default function AnthropicEducationApplicationSite() {
  const projectItems = [
    "Market + macro data pipeline",
    "Signal and feature research",
    "Portfolio construction + backtesting",
    "Risk analytics + reporting",
    "Dashboard built for research review",
  ];

  const claudeItems = [
    "Debugging",
    "Architecture",
    "Documentation",
    "Experiment design",
    "Team onboarding",
  ];

  const outcomeItems = [
    "Turn a solo build into a team lab",
    "Give students shared AI infrastructure",
    "Speed up research and documentation",
    "Build a durable student-run system",
  ];

  return (
    <div className="min-h-screen bg-[#06070a] text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.16),transparent_28%),radial-gradient(circle_at_80%_10%,rgba(16,185,129,0.10),transparent_24%),linear-gradient(to_bottom,#05070b,#0a1020,#05070b)]" />

      <main className="mx-auto max-w-6xl px-6 py-8 sm:px-8 lg:px-10">
        <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] shadow-2xl backdrop-blur-xl">
          <div className="grid gap-8 p-8 lg:grid-cols-[1.2fr_0.8fr] lg:p-10">
            <div>
              <div className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-white/70">
                Anthropic Education Proposal
              </div>

              <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl">
                Scaling Ascent Capital from a solo build into a student-run research team.
              </h1>

              <p className="mt-5 max-w-3xl text-base leading-8 text-white/70 sm:text-lg">
                I’m <span className="font-semibold text-white">Scott Dong</span>, founder of <span className="font-semibold text-white">Ascent Capital</span> — a student-built quantitative research platform. It is currently a solo build, designed to grow into a student-run team with school-supported development.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {['Solo founder', 'Student-run', 'School-supported', 'Quant research'].map((tag) => (
                  <span key={tag} className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm text-white/80">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[1.5rem] border border-white/10 bg-black/20 p-6">
                <div className="text-xs uppercase tracking-[0.18em] text-white/45">Current stage</div>
                <div className="mt-2 text-2xl font-semibold">Solo technical build</div>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  Built independently today. Structured to onboard students across research, engineering, and operations.
                </p>
              </div>

              <div className="rounded-[1.5rem] border border-emerald-400/20 bg-emerald-400/10 p-6">
                <div className="text-xs uppercase tracking-[0.18em] text-emerald-200/70">Request</div>
                <p className="mt-2 text-sm leading-7 text-emerald-50/90">
                  Claude access to help scale the project into a real student team.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-8">
            <div className="text-xs uppercase tracking-[0.18em] text-white/45">Project overview</div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">What Ascent Capital is</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/68">
              A modular quantitative research system built to study how professional systematic investing workflows operate in practice.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {projectItems.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-white/82">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(99,102,241,0.10),rgba(255,255,255,0.03))] p-8">
            <div className="text-xs uppercase tracking-[0.18em] text-white/45">Why this matters</div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">Why Claude</h2>
            <p className="mt-4 text-sm leading-7 text-white/68">
              Claude would serve as shared research infrastructure — helping students build faster, understand more, and contribute sooner.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {claudeItems.map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm text-white/82">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-7 lg:col-span-2">
            <div className="text-xs uppercase tracking-[0.18em] text-white/45">Proposal</div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">The plan</h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                <div className="text-sm font-semibold">1. Foundation</div>
                <p className="mt-2 text-sm leading-7 text-white/65">
                  Use the current solo system as the technical base.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                <div className="text-sm font-semibold">2. Team buildout</div>
                <p className="mt-2 text-sm leading-7 text-white/65">
                  Bring in students across research, engineering, and product roles.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                <div className="text-sm font-semibold">3. Shared Claude access</div>
                <p className="mt-2 text-sm leading-7 text-white/65">
                  Use Claude to support coding, onboarding, documentation, and experiments.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-7">
            <div className="text-xs uppercase tracking-[0.18em] text-white/45">Expected outcomes</div>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight">What support unlocks</h2>
            <div className="mt-5 space-y-3">
              {outcomeItems.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-white/80">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <div className="text-xs uppercase tracking-[0.18em] text-white/45">Founder</div>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">Scott Dong</h2>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-white/68">
                Founder of Ascent Capital, a solo-built project designed to become a durable student-run quantitative research initiative.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/20 px-5 py-4 text-sm text-white/75">
              Student-built today. Team-ready next.
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
