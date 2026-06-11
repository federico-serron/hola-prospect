const PHOTOS = [
  {
    src: '/images/machine-cups.webp',
    alt: 'Espresso machine and takeaway cups at Hola Prospect coffee shop, Prospect Adelaide',
    width: 1290,
    height: 1720,
  },
  {
    src: '/images/shelf-bags.webp',
    alt: 'Hola Prospect specialty coffee bags on a shelf framed by hanging plants',
    width: 1288,
    height: 1716,
  },
  {
    src: '/images/bag-shelf-hand.webp',
    alt: 'Barista placing El Mestizo coffee beans on the retail shelf at Hola Prospect',
    width: 1288,
    height: 1950,
  },
]

export default function Gallery() {
  return (
    <section id="gallery" className="py-[72px] md:py-[104px]">
      <div className="mx-auto max-w-[1120px] px-6">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-latte-deep">
          In the Café
        </p>
        <h2 className="mb-12 font-display text-[clamp(2rem,4vw,3rem)] leading-tight">
          Black, white &amp; a little green
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PHOTOS.map(({ src, alt, width, height }) => (
            <img
              key={src}
              src={src}
              alt={alt}
              width={width}
              height={height}
              loading="lazy"
              className="aspect-[3/4] w-full rounded-sm object-cover saturate-[0.92] transition-all duration-300 hover:scale-[1.015] hover:saturate-100"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
