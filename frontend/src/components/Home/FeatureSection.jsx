const features = [
  {
    icon: "📄",
    title: "Resume Analyzer",
    description:
      "Get AI-powered feedback on your resume and identify areas for improvement.",
    accent: "blue",
  },
  {
    icon: "🎤",
    title: "AI Interview",
    description:
      "Practice realistic interview questions and improve your communication with AI.",
    accent: "cyan",
  },
  {
    icon: "💻",
    title: "Coding Practice",
    description:
      "Solve coding problems and strengthen your problem-solving skills.",
    accent: "purple",
  },
  {
    icon: "🧠",
    title: "Aptitude & MCQs",
    description:
      "Practice quantitative, logical, technical, and placement-focused questions.",
    accent: "pink",
  },
  {
    icon: "📊",
    title: "Progress Tracker",
    description:
      "Track your preparation, understand your strengths, and identify areas to improve.",
    accent: "emerald",
  },
  {
    icon: "🏢",
    title: "Company Tracker",
    description:
      "Explore target companies and organize your placement preparation.",
    accent: "amber",
  },
];

function FeaturesSection() {
  return (
    <section
      id="features"
      className="bg-slate-950 px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Everything You Need
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Your Complete Placement
            <span className="block bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
              Preparation Toolkit
            </span>
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-400">
            One platform to help you prepare, practice, and track your
            progress throughout your placement journey.
          </p>

        </div>

        {/* Feature Grid */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => (
            <article
              key={feature.title}
              className="group rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-slate-900"
            >

              {/* Icon */}
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800 text-2xl transition duration-300 group-hover:scale-110">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="mt-6 text-xl font-semibold">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="mt-3 leading-7 text-slate-400">
                {feature.description}
              </p>

              {/* Learn More */}
              <div className="mt-6 text-sm font-medium text-cyan-400">
                Explore feature
                <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default FeaturesSection;