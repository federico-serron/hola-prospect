const NOTES = ['Butterscotch', 'Cocoa', 'Caramel']

export default function Beans() {
  return (
    <section id="beans" className="bg-ink py-[72px] text-paper md:py-[104px]">
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-10 px-6 md:grid-cols-[0.95fr_1.05fr] md:gap-[72px]">
        <img
          className="order-first aspect-[4/5] w-full min-w-0 rounded-sm object-cover"
          src="/images/beans-el-mestizo.webp"
          alt="El Mestizo specialty coffee beans bag and cappuccino at Hola Prospect, Adelaide"
          width="1290"
          height="1720"
          loading="lazy"
        />
        <div className="min-w-0">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-latte">
            House Blend
          </p>
          <h2 className="mb-2 font-display text-[clamp(2rem,4vw,3rem)] leading-tight">
            El Mestizo
          </h2>
          <h3 className="mb-6 font-display text-[1.3rem] italic text-latte">
            Take the hello home
          </h3>
          <p className="mb-4 max-w-[52ch] text-paper/75">
            Our signature blend — well balanced and creamy, with a smooth
            taste that carries through milk or black. Roasted for the way
            Adelaide actually drinks coffee.
          </p>
          <div className="mb-9 mt-7 flex flex-wrap gap-3">
            {NOTES.map((note) => (
              <span
                key={note}
                className="rounded-full border border-paper/30 px-[18px] py-2 text-[0.78rem] uppercase tracking-[0.12em]"
              >
                {note}
              </span>
            ))}
          </div>
          <a
            href="#visit"
            className="inline-block border border-latte px-9 py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.2em] text-latte transition-colors hover:bg-latte hover:text-ink"
          >
            Grab a bag in store
          </a>
        </div>
      </div>
    </section>
  )
}
