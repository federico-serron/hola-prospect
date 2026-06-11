export default function Footer() {
  return (
    <footer className="bg-ink py-12 text-[0.85rem] text-paper/70">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-4 px-6">
        <span className="font-display text-[1.2rem] italic text-paper">Hola Prospect</span>
        <span>129 Churchill Rd, Prospect SA 5082</span>
        <span>© {new Date().getFullYear()} Hola Prospect. All rights reserved.</span>
      </div>
    </footer>
  )
}
