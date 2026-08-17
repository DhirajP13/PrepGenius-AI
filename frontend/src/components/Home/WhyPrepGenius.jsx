const advantages = [
  {
    icon: "🤖",
    title: "AI-Powered",
    description:
      "Use AI to analyze your preparation, practice interviews, understand questions, and get personalized assistance.",
  },
  {
    icon: "📚",
    title: "All-in-One",
    description:
      "Prepare your resume, coding, aptitude, interviews, and placement journey from one platform.",
  },
  {
    icon: "📈",
    title: "Track Progress",
    description:
      "Monitor your preparation, understand your strengths, and identify areas where you need more practice.",
  },
  {
    icon: "🎯",
    title: "Placement Focused",
    description:
      "Designed specifically to help engineering students prepare for real-world placement opportunities.",
  },
];

function WhyPrepGenius() {
  return (
    <section
      className="bg-slate-950 px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Why PrepGenius AI?
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Everything you need to
            <span className="block bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
              prepare with confidence.
            </span>
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-400">
            PrepGenius AI brings intelligent tools and preparation resources
            together so you can spend less time organizing your preparation
            and more time improving your skills.
          </p>

        </div>

        {/* Advantages */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {advantages.map((advantage) => (
            <article
              key={advantage.title}
              className="group rounded-2xl border border-slate-800 bg-slate-900/50 p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-slate-900"
            >

              {/* Icon */}
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-700 bg-slate-800 text-2xl transition duration-300 group-hover:scale-110 group-hover:border-cyan-400/30">
                {advantage.icon}
              </div>

              {/* Title */}
              <h3 className="mt-6 text-xl font-semibold">
                {advantage.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-sm leading-7 text-slate-400">
                {advantage.description}
              </p>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default WhyPrepGenius;