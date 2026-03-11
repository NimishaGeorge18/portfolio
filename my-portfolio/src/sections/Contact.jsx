export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-900 px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-4xl text-center">
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
          Contact
        </p>

        <h2 className="mb-6 text-3xl font-bold md:text-4xl">
          Let’s Connect
        </h2>

        <p className="mx-auto mb-10 max-w-2xl text-slate-300 leading-8">
          I’m currently building my portfolio and exploring opportunities in
          software development, data, and analyst-focused roles. Feel free to
          reach out or connect with me through the platforms below.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="mailto:nimishageorge2000@gmail.com"
            className="rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:scale-105"
          >
            Email Me
          </a>

          <a
            href="https://github.com/NimishaGeorge18"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-slate-700 px-6 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/nimisha-george-518990195/"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-slate-700 px-6 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}