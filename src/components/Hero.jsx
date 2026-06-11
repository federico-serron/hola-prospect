export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh items-end text-white">
      <div
        className="absolute inset-0 bg-cover bg-[center_70%]"
        style={{ backgroundImage: "url('/images/hero-latte.webp')" }}
        role="img"
        aria-label="Flat white coffee on a table at Hola Prospect café in Adelaide"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/35 via-ink/15 to-ink/70" aria-hidden="true" />
      <div className="relative z-10 mx-auto w-full max-w-[1120px] px-6 pb-24">
        <p className="mb-5 text-[0.78rem] font-medium uppercase tracking-[0.28em] opacity-80">
          Specialty Coffee · Prospect · Adelaide
        </p>
        <h1 className="font-display text-[clamp(3rem,9vw,6.5rem)] font-light leading-[1.1]">
          Every language,
          <br />
          one <em>hello.</em>
        </h1>
        <p className="mt-5 max-w-md text-[1.05rem] opacity-90">
          Specialty coffee on Churchill Road, Prospect. Small space, big welcome
          — however you say it.
        </p>
        <a
          href="#visit"
          className="mt-9 inline-block border border-white/70 px-9 py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.2em] transition-colors hover:bg-white hover:text-ink"
        >
          Find Us
        </a>
      </div>
    </section>
  )
}
