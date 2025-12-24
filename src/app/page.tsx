export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section
        className="flex min-h-screen flex-col items-center justify-center px-4"
        style={{ background: "var(--gradient-hero)" }}
      >
        <div className="max-w-4xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-accent">
            Welcome to my portfolio
          </p>
          <h1 className="mb-6 text-5xl font-bold leading-tight sm:text-6xl md:text-7xl">
            Hi, I'm{" "}
            <span className="text-accent">Timothy Moniaga</span>
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-secondary sm:text-xl">
            A passionate developer crafting digital experiences with modern
            technologies.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#projects"
              className="rounded-lg px-8 py-3 font-semibold text-background transition-all hover:opacity-90"
              style={{ background: "var(--gradient-accent)" }}
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-border bg-muted px-8 py-3 font-semibold transition-all hover:border-accent hover:text-accent"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </section>

      {/* Placeholder sections */}
      <section id="about" className="bg-muted px-4 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">About Me</h2>
          <p className="text-secondary">Coming soon...</p>
        </div>
      </section>

      <section id="projects" className="px-4 py-24">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Projects</h2>
          <p className="text-secondary">Coming soon...</p>
        </div>
      </section>

      <section id="contact" className="bg-muted px-4 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Get In Touch</h2>
          <p className="text-secondary">Coming soon...</p>
        </div>
      </section>
    </main>
  );
}
