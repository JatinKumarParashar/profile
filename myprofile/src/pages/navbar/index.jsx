const navigationItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const navItemClass =
  "block rounded-full px-4 py-[0.65rem] text-[0.85rem] font-semibold text-navy no-underline transition-[color,background-color,transform] duration-200 hover:-translate-y-px hover:bg-lightblue/10 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy max-[420px]:px-[0.6rem] max-[420px]:text-[0.77rem] motion-reduce:transition-none motion-reduce:hover:translate-y-0";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-20 border-b border-navy/10 bg-light/90 shadow-[0_0.5rem_1.5rem_rgba(19,27,43,0.06)] backdrop-blur-[0.9rem]">
      <nav
        className="mx-auto flex min-h-[4.5rem] w-full max-w-[73rem] items-center justify-between gap-4 px-6 py-[0.65rem] max-[760px]:px-5 max-[420px]:gap-2 max-[420px]:px-[0.85rem]"
        aria-label="Main navigation"
      >
        <a
          className="group inline-flex shrink-0 items-center gap-[0.7rem] text-[0.95rem] font-bold tracking-[-0.02em] text-black no-underline max-[420px]:gap-[0.45rem] max-[420px]:text-[0.85rem]"
          href="#about"
          aria-label="Jatin Kumar home"
        >
          <span
            className="grid size-[2.45rem] place-items-center rounded-[0.8rem] border border-white/25 bg-navy text-[0.75rem] tracking-[0.04em] text-light shadow-[0_0.35rem_0.9rem_rgba(47,74,99,0.2)] transition-[box-shadow,transform] duration-200 group-hover:-translate-y-0.5 group-hover:-rotate-[3deg] group-hover:shadow-[0_0.55rem_1.1rem_rgba(47,74,99,0.27)] max-[420px]:size-[2.2rem] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:rotate-0"
            aria-hidden="true"
          >
            JK
          </span>
          <span>Jatin Kumar</span>
        </a>

        <ul className="flex items-center gap-[0.35rem] max-[420px]:gap-0">
          {navigationItems.map(({ label, href }) => (
            <li key={label}>
              {href ? (
                <a className={navItemClass} href={href}>
                  {label}
                </a>
              ) : (
                <span className={navItemClass}>{label}</span>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
