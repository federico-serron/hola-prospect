export default function About() {
  return (
    <section id="about" className="py-[72px] md:py-[104px]">
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-10 px-6 md:grid-cols-[1.05fr_0.95fr] md:gap-[72px]">
        <div className="min-w-0">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-latte-deep">
            Our Story
          </p>
          <h2 className="mb-6 font-display text-[clamp(2rem,4vw,3rem)] leading-tight">
            A corner of Prospect that greets you in every language
          </h2>
          <p className="mb-4 max-w-[52ch] text-grey">
            Hola Prospect started with a simple idea: coffee is how the world
            says hello. Our wall carries that greeting in dozens of languages,
            and our counter carries it in every cup.
          </p>
          <p className="max-w-[52ch] text-grey">
            We keep things small and honest — carefully dialled espresso,
            silky milk, compostable cups, and a bench where neighbours,
            kids from the local kindy, and commuters off Churchill Road all
            cross paths.
          </p>
        </div>
        <img
          className="aspect-[4/5] w-full min-w-0 rounded-sm object-cover"
          src="/images/hola-wall-kids.webp"
          alt="Children pointing at the multilingual HOLA mural inside Hola Prospect café, Adelaide"
          width="1290"
          height="1026"
          loading="lazy"
        />
      </div>
    </section>
  )
}
