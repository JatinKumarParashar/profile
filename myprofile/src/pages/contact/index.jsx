import useScrollReveal from "../../hooks/useScrollReveal";

const email = "jatinkparashar123@gmail.com";
const links = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jatin-kumar-6b9866225/",
  },
  {
    label: "GitHub",
    href: "https://github.com/JatinKumarParashar",
  },
];

const Contact = () => {
  const { sectionRef, isVisible } = useScrollReveal();
  const revealClass = `transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
    isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
  }`;

  return (
    <section
        ref={sectionRef}
        id="contact"
        className="relative isolate scroll-mt-20 overflow-hidden bg-[radial-gradient(ellipse_at_85%_15%,rgba(91,145,163,0.16),transparent_34rem)] bg-light px-6 py-[clamp(4rem,8vw,7.5rem)] text-black max-[760px]:px-5"
        aria-labelledby="contact-title"
      >
        <div className="mx-auto w-full max-w-[70rem]">
          <div className={`mb-10 max-w-[43rem] ${revealClass}`}>
            <p className="mb-[1.2rem] flex items-center gap-[0.7rem] text-xs font-bold uppercase tracking-[0.16em] text-lightblue">
              <span
                className="h-0.5 w-[1.7rem] rounded-sm bg-lightblue"
                aria-hidden="true"
              />
              Get in touch
            </p>
            <h2
              id="contact-title"
              className="m-0 text-[clamp(2.4rem,6vw,4.5rem)] font-[750] leading-[1.05] tracking-[-0.06em]"
            >
              Have an idea? <span className="text-navy">Let’s talk.</span>
            </h2>
            <p className="mt-5 text-[clamp(1rem,2vw,1.15rem)] leading-[1.7] text-navy">
              I’m always open to meaningful projects, thoughtful conversations,
              and new opportunities.
            </p>
          </div>

          <div
            className={`relative grid grid-cols-[minmax(0,1.15fr)_minmax(15rem,0.85fr)] gap-10 overflow-hidden rounded-[2rem] border border-white/10 bg-navy p-[clamp(1.5rem,5vw,4rem)] text-light shadow-[0_1.5rem_4rem_rgba(19,27,43,0.2)] max-[760px]:grid-cols-1 max-[760px]:gap-8 ${revealClass}`}
          >
            <div
              className="pointer-events-none absolute -right-20 -top-24 -z-0 size-80 rounded-full bg-lightblue/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative z-10">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-light/70">
                The best way to reach me
              </p>
              <a
                className="inline-flex items-center gap-3 [overflow-wrap:anywhere] text-[clamp(1rem,3.8vw,2rem)] font-semibold tracking-[-0.035em] text-light underline decoration-lightblue underline-offset-8 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-light motion-reduce:transition-none"
                href={`mailto:${email}`}
                aria-label={`Email Jatin Kumar at ${email}`}
              >
                {email}
                <span className="text-base text-lightblue" aria-hidden="true">
                  ↗
                </span>
              </a>
              <p className="mt-6 max-w-[28rem] text-sm leading-7 text-light/75">
                Tell me what you’re working on, what you’re curious about, or
                just say hello. I’ll be glad to hear from you.
              </p>
            </div>

            <div className="relative z-10 flex flex-col justify-center border-l border-light/15 pl-10 max-[760px]:border-l-0 max-[760px]:border-t max-[760px]:pl-0 max-[760px]:pt-7">
              <p className="mb-4 text-sm font-semibold text-light/75">
                Find me elsewhere
              </p>
              <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      className="inline-flex items-center gap-2 rounded-full border border-light/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-light no-underline transition-[background-color,color,transform] duration-200 hover:-translate-y-0.5 hover:bg-light hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {label}
                      <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
  );
};



export default Contact;