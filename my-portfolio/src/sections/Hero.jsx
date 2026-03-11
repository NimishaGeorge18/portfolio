export default function Hero() {
  return (
    <section className="relative flex min-h-screen pt-24 flex-col items-center justify-center px-6 text-center bg-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0 -z-10 flex justify-center">
            <div className="h-[500px] w-[500px] rounded-full bg-cyan-500/20 blur-3xl"></div>
        </div> 
      <p className="mb-4 text-sm uppercase tracking-[0.3em] text-slate-400">
        Portfolio
      </p>

      <h1 className="mb-4 text-5xl font-bold leading-tight md:text-7xl">
        Hi, I’m <span className="text-cyan-400">Nimisha George</span>
      </h1>

      <p className="max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
        Computer Science graduate student building projects in software
        development, data analysis, and machine learning.
      </p>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
  <a
    href="#projects"
    className="rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:scale-105"
  >
    View Projects
  </a>

  <a
    href="/Nimisha George Resume.pdf"
    target="_blank"
    rel="noreferrer"
    className="rounded-full border border-slate-600 px-6 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
  >
    View Resume
  </a>

  <a
    href="/Nimisha George Resume.pdf"
    download
    className="rounded-full border border-slate-600 px-6 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
  >
    Download Resume
  </a>
</div>
    </section>
  )
}