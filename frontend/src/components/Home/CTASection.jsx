function CTASection() {
  return (
    <section className="bg-slate-950 px-6 py-24 text-white">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-blue-950/60 via-slate-900 to-cyan-950/40 px-6 py-16 text-center shadow-2xl shadow-cyan-500/10 sm:px-12">

        {/* Background Glow */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl" />

        {/* Content */}
        <div className="relative z-10">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Start Your Journey
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Ready to prepare
            <span className="block bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
              smarter?
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-400">
            Build your skills, practice with AI, track your progress,
            and take the next step toward your placement goals.
          </p>

          <button
            type="button"
            className="mt-8 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 font-semibold text-white shadow-lg shadow-cyan-500/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-cyan-500/40"
          >
            Start Preparing
            <span className="ml-2">→</span>
          </button>

        </div>

      </div>
    </section>
  );
}

export default CTASection;