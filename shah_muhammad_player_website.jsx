export default function ShahMuhammadWebsite() {
  const stats = [
    { label: "Height", value: "6'11\"" },
    { label: "Weight", value: "220 lbs" },
    { label: "Wingspan", value: "7'6\"" },
    { label: "Standing Vertical", value: "48\"" },
    { label: "Running Vertical", value: "50\"" },
    { label: "3/4 Court Speed", value: "2.8 sec" },
  ];

  const journey = [
    "2022–2023 • Seton Hall",
    "2023–2024 • College of Southern Idaho (CSI)",
    "2024–2025 • UMass",
    "2025–2026 • Florida State University",
  ];

  const strengths = [
    "Elite rim runner",
    "Vertical lob threat",
    "Rim protection and shot blocking",
    "High-motor rebounder",
    "Runs the floor in transition",
    "Length and athleticism that change possessions",
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_30%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="mb-3 inline-block rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.25em] text-white/75">
                Official Website • shah4.com
              </p>
              <h1 className="text-5xl font-black tracking-tight md:text-7xl">
                Elijah Shahid Muhammad
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/75 md:text-xl">
                6’11” forward/center with a 7’6” wingspan, elite vertical pop, and the kind of rim-running,
                lob-finishing, shot-blocking presence that translates to the next level.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#film"
                  className="rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-black shadow-lg transition hover:scale-[1.02]"
                >
                  Watch Film
                </a>
                <a
                  href="#contact"
                  className="rounded-2xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Contact
                </a>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
              <div className="aspect-[4/5] rounded-[1.5rem] border border-dashed border-white/15 bg-black/30 p-6">
                <div className="flex h-full flex-col justify-between rounded-[1.25rem] bg-gradient-to-br from-white/10 to-transparent p-6">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-white/50">Player Snapshot</p>
                    <h2 className="mt-3 text-3xl font-bold">Built for impact above the rim</h2>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {stats.slice(0, 4).map((item) => (
                      <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <div className="text-xs uppercase tracking-[0.2em] text-white/45">{item.label}</div>
                        <div className="mt-2 text-xl font-bold">{item.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-12">
        <div className="grid gap-4 md:grid-cols-3">
          {stats.map((item) => (
            <div key={item.label} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 shadow-xl">
              <p className="text-sm uppercase tracking-[0.2em] text-white/45">{item.label}</p>
              <p className="mt-3 text-3xl font-black">{item.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-12">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/45">Scouting Overview</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight">Role clarity. Measurables. Production upside.</h2>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-white/75">
              Elijah Shahid Muhammad is a high-level frontcourt prospect whose game is anchored by length,
              athleticism, vertical spacing, and defensive disruption. He runs the floor hard, finishes above
              the rim, rebounds outside his area, and offers real value as a lob threat and weak-side rim protector.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {strengths.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-black/25 p-4 text-white/85">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-black/25 p-8 shadow-2xl">
            <p className="text-sm uppercase tracking-[0.3em] text-white/45">College Journey</p>
            <div className="mt-6 space-y-4">
              {journey.map((step, index) => (
                <div key={step} className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 font-bold">
                    {index + 1}
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white/85">
                    {step}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.2em] text-white/45">Academics</p>
              <p className="mt-2 text-lg font-semibold">Dean’s List all four years</p>
              <p className="mt-3 text-sm text-white/70">Primary language: English • Second language: Japanese</p>
            </div>
          </div>
        </div>
      </section>

      <section id="film" className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/45">Film & Highlights</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight">Put the best clips where scouts can find them fast</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/75">
              Replace the buttons below with highlight film, full-game footage, pro day clips, and verified testing.
              Keep the first 30–45 seconds focused on rim runs, lobs, rebounds, shot blocks, and transition plays.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#" className="rounded-2xl bg-white px-6 py-3 font-semibold text-black">Highlight Reel</a>
              <a href="#" className="rounded-2xl border border-white/20 bg-white/5 px-6 py-3 font-semibold text-white">Full Game Film</a>
              <a href="#" className="rounded-2xl border border-white/20 bg-white/5 px-6 py-3 font-semibold text-white">Testing / Pro Day</a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-2xl">
            <div className="flex aspect-video items-center justify-center rounded-[1.5rem] border border-dashed border-white/15 bg-black/30 text-center text-white/45">
              Embed highlight video here
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="border-t border-white/10 bg-white/[0.03]">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-white/45">Contact</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight">For scouts, agents, teams, and opportunities at shah4.com</h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/75">
                Make it easy for decision-makers to reach out through shah4.com. Include direct contact, representation details, a downloadable player résumé, one primary film link, and any official scouting materials in one place.
              </p>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-black/25 p-8 shadow-2xl">
              <div className="space-y-5 text-lg">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-white/45">Email</p>
                  <p className="mt-2 font-semibold">muhammad.elijahs78@gmail.com</p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-white/45">Phone</p>
                  <p className="mt-2 font-semibold">347-637-9671</p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-white/45">Availability</p>
                  <p className="mt-2 text-white/80">Open to professional opportunities, scouting inquiries, workouts, and team evaluation.</p>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="https://shah4.com" className="rounded-2xl bg-white px-5 py-3 font-semibold text-black">Visit shah4.com</a>
                <a href="mailto:muhammad.elijahs78@gmail.com" className="rounded-2xl border border-white/20 bg-white/5 px-5 py-3 font-semibold text-white">Email Now</a>
                <a href="tel:3476379671" className="rounded-2xl border border-white/20 bg-white/5 px-5 py-3 font-semibold text-white">Call</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
