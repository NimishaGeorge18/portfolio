export default function About() {
  return (
    <section
      id="about"
      className="bg-slate-900 px-6 py-24 text-white"
    >
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <div>
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
            About Me
          </p>

          <h2 className="mb-6 text-3xl font-bold md:text-4xl">
            Building software and data-driven solutions
          </h2>

          <p className="mb-4 text-slate-300 leading-8">
            I’m a Computer Science graduate student with a background in software
            development and a growing interest in data analysis and machine learning.
            I enjoy building practical applications, learning modern technologies,
            and creating projects that solve real problems.
          </p>

          <p className="text-slate-300 leading-8">
            My work so far includes web development, backend APIs, data-focused
            academic projects, and machine learning models. I’m currently focused
            on strengthening my portfolio through hands-on projects and continuous learning.
          </p>
        </div>

        <div>
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
            Skills
          </p>

          <h2 className="mb-6 text-3xl font-bold md:text-4xl">
            Tech Stack
          </h2>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {[
              "Python",
              "JavaScript",
              "React",
              "HTML",
              "CSS",
              "Tailwind CSS",
              "SQL",
              "MongoDB",
              "Node.js",
              "FastAPI",
              "Git",
              "Machine Learning",
            ].map((skill) => (
              <div
                key={skill}
                className="rounded-2xl border border-slate-700 bg-slate-950 px-4 py-4 text-center text-sm font-medium text-slate-200 transition hover:border-cyan-400 hover:text-cyan-400"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}