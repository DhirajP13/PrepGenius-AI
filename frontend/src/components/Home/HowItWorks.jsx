const steps = [
  {
    number: "01",
    title: "Create Your Account",
    description:
      "Create your PrepGenius AI account and set up your placement preparation profile.",
  },
  {
    number: "02",
    title: "Practice & Prepare",
    description:
      "Work on coding, aptitude, interviews, resume improvement, and other placement skills.",
  },
  {
    number: "03",
    title: "Track Your Progress",
    description:
      "Monitor your performance and understand which areas need more practice.",
  },
  {
    number: "04",
    title: "Get Placement Ready",
    description:
      "Use your preparation insights to build confidence and become placement ready.",
  },
];

function HowItWorks() {
  return (
    <section className="bg-slate-950 px-6 py-24 text-white">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            How It Works
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            From preparation to
            <span className="block bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
              placement readiness.
            </span>
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-400">
            Follow a simple preparation journey designed to help you
            continuously practice, improve, and track your progress.
          </p>

        </div>

        {/* Steps */}
        <div className="relative mt-20">

          {/* Connecting Line - Desktop */}
          <div className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-px bg-gradient-to-r from-cyan-500/10 via-cyan-400/50 to-cyan-500/10 lg:block" />

          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

            {steps.map((step) => (
              <article
                key={step.number}
                className="relative text-center"
              >

                {/* Step Number */}
                <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-cyan-400/30 bg-slate-900 text-lg font-bold text-cyan-300 shadow-lg shadow-cyan-500/10">
                  {step.number}
                </div>

                {/* Content */}
                <h3 className="mt-7 text-xl font-semibold">
                  {step.title}
                </h3>

                <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-slate-400">
                  {step.description}
                </p>

              </article>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default HowItWorks;