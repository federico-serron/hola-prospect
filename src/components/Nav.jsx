import { useEffect, useState } from 'react'

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#beans', label: 'Our Coffee' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#visit', label: 'Visit' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.body.style.overflow = open ? 'hidden' : ''
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-paper/90 text-ink shadow-[0_1px_0_rgba(20,20,20,0.08)] backdrop-blur-md'
            : 'text-white'
        }`}
      >
        <div className="mx-auto flex max-w-[1120px] items-center justify-between px-6 py-5">
          <a href="#top" className="font-display text-[1.35rem] italic" aria-label="Hola Prospect home">
            Hola
            <span className="ml-2 font-body text-[0.7rem] font-medium uppercase not-italic tracking-[0.3em]">
              Prospect
            </span>
          </a>

          {/* Desktop links */}
          <nav aria-label="Main navigation">
            <ul className="hidden items-center gap-8 md:flex">
              {LINKS.map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-[0.8rem] font-medium uppercase tracking-[0.14em] opacity-85 transition-opacity hover:opacity-100"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Burger (mobile) */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            className="-mr-2 flex h-10 w-10 flex-col items-center justify-center gap-[7px] md:hidden"
          >
            <span className="h-px w-7 bg-current" />
            <span className="h-px w-7 bg-current" />
          </button>
        </div>
      </header>

      {/* Backdrop — sibling of header so it anchors to the viewport */}
      <div
        onClick={() => setOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-[55] bg-ink/40 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Sliding drawer */}
      <nav
        id="mobile-menu"
        aria-label="Mobile navigation"
        className={`fixed inset-y-0 right-0 z-[60] flex w-[78%] max-w-xs flex-col justify-between bg-ink px-8 pb-10 pt-24 text-paper transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Close (X) */}
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
          className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center"
        >
          <span className="absolute h-px w-7 rotate-45 bg-paper" />
          <span className="absolute h-px w-7 -rotate-45 bg-paper" />
        </button>

        <ul className="flex flex-col gap-7">
          {LINKS.map(({ href, label }, i) => (
            <li
              key={href}
              style={{ transitionDelay: open ? `${150 + i * 60}ms` : '0ms' }}
              className={`transition-all duration-500 ${
                open ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'
              }`}
            >
              <a
                href={href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-3 font-display text-3xl italic"
              >
                <span className="font-body text-[0.65rem] font-medium not-italic tracking-[0.2em] text-latte">
                  0{i + 1}
                </span>
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div
          className={`text-[0.78rem] leading-relaxed text-paper/50 transition-opacity delay-300 duration-500 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <p className="mb-1 font-display text-base italic text-latte">Say hola</p>
          <p>129 Churchill Rd, Prospect SA 5082</p>
          <p>Mon–Fri 7–3 · Sat 6–10:30</p>
        </div>
      </nav>
    </>
  )
}
