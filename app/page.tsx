export default function RobloxPortfolioTemplate() {
  const stats = [
    { label: "Experience", value: "5+ Years" },
    { label: "Core Focus", value: "Luau" },
    { label: "Approach", value: "Reusable Systems" },
  ];

  const projects = [
    {
      title: "Recording System Showcase",
      type: "Replay System",
      description:
        "A Luau-based replay system for Roblox that records live gameplay transforms and replays them inside a ViewportFrame. Built with clone-based timeline capture, per-frame sampling, adjustable replay length, and a responsive UI for toggles and sliders.",
      tags: ["Luau", "Replay System", "ViewportFrame", "UI"],
      accent: "from-cyan-400/20 to-blue-500/20",
      thumbnail: "https://t7.rbxcdn.com/180DAY-57443971b3b446cb6440e98718617428",
      link: "https://www.roblox.com/games/8020318924/Recording-System-Showcase",
      cta: "Play on Roblox",
    },

    {
    title: "Please donate?",
    type: "Gameplay / System",
    description:
      "A basic unfinished pls-donate stand",
    tags: ["Luau", "pls-donate", "API"],
    accent: "from-pink-400/20 to-rose-500/20",
    thumbnail: "https://t1.rbxcdn.com/180DAY-72e3bf7380cc3afa336d930623036561",
    link: "https://www.roblox.com/games/137491434459594/UITesting",
    cta: "Play on Roblox",
    },
    
    {
      title: "California DMV Test",
      type: "Quiz / Educational Game",
      description:
        "A Roblox quiz game that tests your California DMV knowledge using real permit test questions. Players answer multiple-choice questions before the timer runs out, compete with others, and track correct and incorrect answers on a leaderboard.",
      tags: ["Luau", "Quiz System", "UI", "Gameplay"],
      accent: "from-orange-400/20 to-red-500/20",
      thumbnail: "https://t5.rbxcdn.com/180DAY-2d1bce8a7bbdcdd0e6dc378c7b6f566c",
      link: "https://www.roblox.com/games/82445762490588/DMV-CALIFORNIA-2026-TEST",
      cta: "Play on Roblox",
    },
    {
      title: "Anticheat method testing",
      type: "Anticheat",
      description: "A game showcasing my methods of anticheats making exploits harder to accomplish",
      tags: ["Anticheat", "System"],
      accent: "from-indigo-400/20 to-sky-400/20",
      thumbnail: "https://t5.rbxcdn.com/180DAY-2d1bce8a7bbdcdd0e6dc378c7b6f566c",
      link: "https://www.roblox.com/games/107310202687356/Anticheat-method-testing",
      cta: "Play on Roblox",
    },
    {
      title: "Homing Missile Showcase",
      type: "Physics / Interception",
      description:
        "A physics demonstration where homing rockets intercept moving targets using quadratic interception logic to predict impact trajectories.",
      tags: ["Luau", "Physics", "Trajectory", "Interception"],
      accent: "from-violet-400/20 to-fuchsia-500/20",
      thumbnail: "https://t6.rbxcdn.com/180DAY-22ffc3da9aa08e9c1981bf697e274021",
      link: "https://www.roblox.com/games/83499849593611/Homing-Missile-Showcase",
      cta: "Play on Roblox",
    },
    {
      title: "Basketball Trajectory",
      type: "Physics / Gameplay",
      description:
        "Physics-based basketball shooting system with a skill-based timing meter.",
      tags: ["Luau", "Physics", "Trajectory", "Gameplay"],
      accent: "from-emerald-400/20 to-teal-500/20",
      thumbnail: "https://t3.rbxcdn.com/180DAY-3b2ec062707376a89a223ea44c20d408",
      link: "https://www.roblox.com/games/138428556561179/Basketball-Trajectory",
      cta: "Play on Roblox",
    },
  ];

  const capabilities = [
    "Basketball gameplay systems",
    "Responsive input and movement",
    "Physics-assisted gameplay",
    "Client-side architecture",
    "Animation flow",
    "UI transitions",
    "Optimization",
    "Reusable module design",
  ];

  const stack = [
    "Roblox Studio",
    "Luau",
    "Roblox VM experience",
    "ByteNet",
    "Custom loaders",
    "Typed modules",
    "Spring motion",
  ];

  return (
    <main className="min-h-screen bg-neutral-950 text-white selection:bg-cyan-400/30">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.14),transparent_30%),radial-gradient(circle_at_top_right,rgba(139,92,246,0.14),transparent_28%),radial-gradient(circle_at_bottom,rgba(16,185,129,0.12),transparent_24%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:42px_42px] [mask-image:linear-gradient(to_bottom,white,transparent)] opacity-20" />

        <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-6 pb-16 pt-6 sm:px-8 lg:px-10">
          <header className="mb-14 flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-xl">
            <div>
              <p className="text-sm font-semibold tracking-[0.22em] text-white/70 uppercase">Portfolio</p>
            </div>
            <nav className="hidden items-center gap-7 text-sm text-white/70 md:flex">
              <a href="#work" className="transition hover:text-white">Work</a>
              <a href="#capabilities" className="transition hover:text-white">Capabilities</a>
              <a href="#stack" className="transition hover:text-white">Stack</a>
              <a href="#contact" className="transition hover:text-white">Contact</a>
            </nav>
            <a
              href="#contact"
              className="rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200 transition hover:bg-cyan-400/20"
            >
              Let&apos;s Build
            </a>
          </header>

          <section className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div>
              <div className="mb-6 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/70 backdrop-blur-xl">
                @YcIay | Roblox Developer | 18 Years Old
              </div>

              <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
                Luau Systems & Anti-Cheat Engineering
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-7 text-white/65 sm:text-lg">
                I&apos;ve been working with Roblox and its virtual machine for 5+ years, with a core focus in Luau. My work centers on organized systems, responsive gameplay feel, and reusable architecture for long-term development.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#work"
                  className="rounded-full bg-white px-5 py-3 text-sm font-medium text-neutral-950 transition hover:scale-[1.02]"
                >
                  View Selected Work
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white/85 backdrop-blur-xl transition hover:bg-white/10"
                >
                  Contact
                </a>
              </div>

              <div className="mt-12 grid gap-4 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
                  >
                    <p className="text-2xl font-semibold text-white">{stat.value}</p>
                    <p className="mt-1 text-sm text-white/55">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-cyan-400/10 via-transparent to-violet-500/10 blur-2xl" />
              <div className="relative space-y-4">
                <div className="rounded-[2rem] border border-white/10 bg-neutral-900/85 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.22em] text-cyan-200/70">
                        Featured Build
                      </p>
                      <h2 className="mt-2 text-2xl font-semibold">Roblox Systems & Gameplay Engineering</h2>
                    </div>
                    <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60">
                      Case Study
                    </div>
                  </div>

                  <div className="rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-cyan-400/15 via-transparent to-blue-500/15 p-5">
                    <div className="grid gap-3 sm:grid-cols-2">
                      {[
                        "Custom gameplay mechanics and experimental systems",
                        "Module loader with an organized debugging system",
                        "Anticheat disabling popular exploitations",
                        "Physics-driven gameplay and simulations",
                      ].map((item) => (
                        <div
                          key={item}
                          className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/75"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {["Luau", "Physics", "Gameplay", "Systems"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
                    <p className="text-sm text-white/55">Focus</p>
                    <p className="mt-2 text-lg font-medium text-white">Organized systems with responsive gameplay feel</p>
                  </div>
                  <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
                    <p className="text-sm text-white/55">Approach</p>
                    <p className="mt-2 text-lg font-medium text-white">Reusable systems built to stay maintainable as projects grow</p>
                  </div>
                <a>
              </a>
            </div>
          </div>
        </div>
      </section>
        </div>
      </div>

      <section id="work" className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-cyan-200/70">Selected Work</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Showcases</h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-white/55">
            A mix of Roblox basketball systems, cash grab systems, UI work, physics showcases, and etc.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group rounded-[2rem] border border-white/10 bg-white/5 p-5 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.07]"
            >
              <div className="relative mb-5 h-48 overflow-hidden rounded-[1.5rem] border border-white/10">
                {project.thumbnail && (
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="absolute inset-0 h-full w-full object-cover opacity-30"
                  />
                )}

                <div className={`absolute inset-0 bg-gradient-to-br ${project.accent}`} />

                <div className="relative flex h-full items-end rounded-[1.2rem] border border-white/10 bg-black/20 p-4">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/55">
                      {project.type}
                    </p>
                    <p className="mt-2 text-xl font-semibold text-white">{project.title}</p>
                  </div>
                </div>
              </div>
              <p className="text-sm leading-6 text-white/65">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-white/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-block text-sm font-medium text-cyan-200 transition group-hover:translate-x-1"
              >
                {project.cta} →
              </a>
            </article>
          ))}
        </div>
      </section>


      <section id="stack" className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10">
        <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/6 to-white/[0.03] p-7 sm:p-8">
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-cyan-200/70">Stack & Workflow</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {stack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-black/20 px-4 py-2 text-sm text-white/75"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 pb-20 sm:px-8 lg:px-10">
        <div className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-white/5 p-8 sm:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.16),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(139,92,246,0.14),transparent_32%)]" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium uppercase tracking-[0.22em] text-cyan-200/70">Contact</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Have a project in mind?</h2>
              <p className="mt-4 text-base leading-7 text-white/65">
                I&apos;m open to Roblox work involving basketball systems, Luau architecture, physics support, gameplay responsiveness, reusable modules, and performance-focused polish.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:slamtran2008@gmail.com"
                className="rounded-full bg-white px-5 py-3 text-sm font-medium text-neutral-950 transition hover:scale-[1.02]"
              >
                Email Me
              </a>
              <a
                href="https://discord.com/users/716369902763769946"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white/85 transition hover:bg-white/10"
              >
                Discord (clay6739)
              </a>
              <a
                href="https://www.roblox.com/users/2405872670/profile"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white/85 transition hover:bg-white/10"
              >
                Roblox (@YcIay)
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
