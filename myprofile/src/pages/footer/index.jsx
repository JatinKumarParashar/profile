const Footer = () => (
  <footer className="bg-black px-6 py-7 text-light max-[760px]:px-5">
        <div className="mx-auto flex w-full max-w-[70rem] flex-wrap items-center justify-between gap-5">
          <div>
            <a
              className="font-bold tracking-[-0.02em] text-light no-underline transition-colors hover:text-lightblue motion-reduce:transition-none"
              href="#about"
            >
              Jatin Kumar
            </a>
            <p className="mb-0 mt-1 text-xs text-light/60">
              Building thoughtful digital experiences.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 text-sm">
              <li>
                <a
                  className="text-light/75 no-underline transition-colors hover:text-white motion-reduce:transition-none"
                  href="#about"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  className="text-light/75 no-underline transition-colors hover:text-white motion-reduce:transition-none"
                  href="#projects"
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  className="text-light/75 no-underline transition-colors hover:text-white motion-reduce:transition-none"
                  href="#contact"
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          <p className="m-0 w-full border-t border-light/10 pt-5 text-xs text-light/50 sm:w-auto sm:border-0 sm:pt-0">
            © {new Date().getFullYear()} Jatin Kumar
          </p>
        </div>
  </footer>
);

export default Footer;