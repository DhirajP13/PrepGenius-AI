function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />

      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

      <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:px-8">

        {/* Left Content */}
        <div className="relative z-10">

          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
            <span>✦</span>
            AI-Powered Placement Preparation
          </div>

          {/* Heading */}
          <h2 className="max-w-3xl text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Prepare Smarter.
            <span className="block bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Get Placement Ready.
            </span>
          </h2>

          {/* Description */}
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            Prepare for your placement journey with AI-powered resume
            analysis, coding practice, aptitude questions, mock interviews,
            and personalized progress tracking.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">

            <button
              type="button"
              className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-3.5 font-semibold text-white shadow-lg shadow-cyan-500/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-cyan-500/40"
            >
              Start Preparing
              <span className="ml-2">→</span>
            </button>

            <button
              type="button"
              className="rounded-xl border border-slate-700 bg-slate-900/70 px-7 py-3.5 font-semibold text-slate-200 transition duration-300 hover:border-cyan-400/50 hover:bg-slate-800"
            >
              Explore Features
            </button>

          </div>

          {/* Trust message */}
          <div className="mt-8 flex items-center gap-3 text-sm text-slate-400">
            <div className="flex -space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-slate-950 bg-blue-500 text-xs">
                AI
              </div>

              <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-slate-950 bg-cyan-500 text-xs">
                CV
              </div>

              <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-slate-950 bg-purple-500 text-xs">
                DS
              </div>
            </div>

            <span>
              One platform for your complete placement preparation.
            </span>
          </div>

        </div>

        {/* Right Visual */}
        <div className="relative flex items-center justify-center">

          {/* Main Glow */}
          <div className="absolute h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />

          {/* AI Workspace */}
          <div className="relative w-full max-w-xl rounded-3xl border border-cyan-400/20 bg-slate-900/80 p-5 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl">

            {/* Browser Header */}
            <div className="mb-5 flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-red-400" />
                <div className="h-3 w-3 rounded-full bg-yellow-400" />
                <div className="h-3 w-3 rounded-full bg-green-400" />
              </div>

              <span className="text-xs text-slate-500">
                PrepGenius AI
              </span>
            </div>

            {/* Dashboard Header */}
            <div className="mb-5">
              <p className="text-sm text-cyan-400">
                Your preparation dashboard
              </p>

              <h2 className="mt-1 text-2xl font-bold">
                Ready to improve?
              </h2>
            </div>

            {/* Feature Grid */}
            <div className="grid grid-cols-2 gap-4">

              <div className="rounded-2xl border border-blue-400/20 bg-blue-500/10 p-5 transition duration-300 hover:-translate-y-1">
                <div className="mb-3 text-2xl">📄</div>
                <h3 className="font-semibold">
                  Resume Analyzer
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  AI-powered feedback
                </p>

                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full w-4/5 rounded-full bg-blue-400" />
                </div>
              </div>

              <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-5 transition duration-300 hover:-translate-y-1">
                <div className="mb-3 text-2xl">🎤</div>
                <h3 className="font-semibold">
                  AI Interview
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Practice with AI
                </p>

                <div className="mt-4 flex items-center gap-2 text-sm text-cyan-300">
                  ● Ready to practice
                </div>
              </div>

              <div className="rounded-2xl border border-purple-400/20 bg-purple-500/10 p-5 transition duration-300 hover:-translate-y-1">
                <div className="mb-3 text-2xl">💻</div>
                <h3 className="font-semibold">
                  Coding Practice
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Improve problem solving
                </p>

                <div className="mt-4 text-sm text-purple-300">
                  24 problems available
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-5 transition duration-300 hover:-translate-y-1">
                <div className="mb-3 text-2xl">📈</div>
                <h3 className="font-semibold">
                  Progress Tracker
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Track your preparation
                </p>

                <div className="mt-4 text-sm text-emerald-300">
                  Improving steadily
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default HeroSection;