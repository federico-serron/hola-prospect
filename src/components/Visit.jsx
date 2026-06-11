const HOURS = [
  { day: 'Monday – Friday', time: '7:00 AM – 3:00 PM' },
  { day: 'Saturday', time: '6:00 AM – 10:30 AM' },
  { day: 'Sunday', time: 'Closed' },
]

export default function Visit() {
  return (
    <section id="visit" className="border-t border-ink/5 bg-white py-[72px] md:py-[104px]">
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-10 px-6 md:grid-cols-2 md:gap-[72px]">
        <div className="min-w-0">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-latte-deep">
            Visit
          </p>
          <h2 className="mb-6 font-display text-[clamp(2rem,4vw,3rem)] leading-tight">
            Say hola
          </h2>
          <address className="mb-7 text-[1.05rem] not-italic text-grey">
            129 Churchill Rd
            <br />
            Prospect SA 5082, Adelaide
          </address>
          <ul>
            {HOURS.map(({ day, time }) => (
              <li
                key={day}
                className="flex justify-between border-b border-ink/10 py-3.5 text-[0.95rem]"
              >
                <span className="font-medium">{day}</span>
                <span className="text-grey">{time}</span>
              </li>
            ))}
          </ul>
        </div>
        <iframe
          className="h-full min-h-80 w-full min-w-0 rounded-sm border-0 grayscale contrast-[1.05]"
          title="Map — Hola Prospect, 129 Churchill Rd, Prospect SA 5082"
          src="https://www.google.com/maps?q=129+Churchill+Rd,+Prospect+SA+5082&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>
  )
}
