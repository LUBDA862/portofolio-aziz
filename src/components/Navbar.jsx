export default function Navbar({ initials, links }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-cream/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#home" className="flex items-center gap-2 font-bold">
          <span className="grid size-9 place-items-center rounded-lg bg-brand text-sm text-white">
            {initials}
          </span>
          <span className="hidden sm:inline">Portfolio</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className="text-sm font-medium text-muted hover:text-brand"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}