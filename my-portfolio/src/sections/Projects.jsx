const projects = [
  {
    title: "Alcohol Recognition & Recommendation System",
    description:
      "A MERN-based application focused on recognizing alcohol types and providing recommendations through an interactive user experience.",
    tech: ["MongoDB", "Express", "React", "Node.js"],
    status: "In Progress",
    github: "#",
    demo: "#",
  },
  {
    title: "Electricity Consumption Forecasting",
    description:
      "A time series forecasting project using FBProphet to analyze and predict New York City electricity consumption trends.",
    tech: ["Python", "Pandas", "FBProphet", "Data Analysis"],
    status: "Academic Project",
    github: "#",
    demo: "#",
  },
  {
    title: "Bank Marketing Classification",
    description:
      "A machine learning project comparing multiple classification algorithms to evaluate predictive performance on marketing data.",
    tech: ["Python", "Scikit-learn", "Machine Learning", "Data Science"],
    status: "Academic Project",
    github: "#",
    demo: "#",
  },
]

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-slate-950 px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
          Projects
        </p>

        <h2 className="mb-6 text-3xl font-bold md:text-4xl">
          Things I’ve Built
        </h2>

        <p className="mb-12 max-w-2xl text-slate-300 leading-8">
          A collection of software, data, and machine learning projects that reflect
          my growing experience in building practical and problem-solving solutions.
        </p>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-cyan-400"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-4">
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  <span className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300">
                    {project.status}
                  </span>
                </div>

                <p className="mb-6 text-slate-300 leading-7">
                  {project.description}
                </p>

                <div className="mb-6 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <a
                  href={project.github}
                  className="rounded-full border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-cyan-400 hover:text-cyan-400"
                >
                  GitHub
                </a>

                <a
                  href={project.demo}
                  className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:scale-105"
                >
                  Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}