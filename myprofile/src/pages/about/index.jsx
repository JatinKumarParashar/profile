import image from "../../assets/196A5251.JPG";
import useScrollReveal from "../../hooks/useScrollReveal";

const skills = ["React", "Next.js", "Node.js", "Generative AI", "Databases","REST APIs", "Tailwind CSS", "Python", "Express", "Socket.IO", "Sequelize", "JWT", "Vite", "Redux", "Neo4j", "LangChain"];

const About = () => {
  const { sectionRef, isVisible } = useScrollReveal();
  const revealClass = `transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
    isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
  }`;

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[radial-gradient(ellipse_at_8%_12%,rgba(91,145,163,0.14),transparent_34rem)] bg-light px-6 py-[clamp(4rem,8vw,7.5rem)] text-black max-[760px]:px-5"
      aria-labelledby="about-title"
    >
      <div className="mx-auto w-full max-w-[70rem]">
        <header className={`mb-[clamp(2.5rem,6vw,4.5rem)] ${revealClass}`}>
          <p className="mb-[1.2rem] flex items-center gap-[0.7rem] text-xs font-bold uppercase tracking-[0.16em] text-lightblue">
            <span
              className="h-0.5 w-[1.7rem] rounded-sm bg-lightblue"
              aria-hidden="true"
            />
            Get to know me
          </p>
          <h1
            id="about-title"
            className="m-0 text-[clamp(2.7rem,7vw,5rem)] font-[750] leading-[1.04] tracking-[-0.065em]"
          >
            Hello, I’m <span>Jatin Kumar.</span>
          </h1>
          <p className="mt-[1.2rem] text-[clamp(1rem,2vw,1.25rem)] text-navy">
            Engineer by training, developer by passion.
          </p>
        </header>

        <div className="grid grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] items-center gap-[clamp(2rem,6vw,5.5rem)] max-[760px]:grid-cols-1 max-[760px]:gap-10">
          <div
            className={`relative mx-auto w-full max-w-[27rem] pb-4 pr-4 max-[760px]:max-w-[23rem] ${revealClass} delay-100`}
          >
            <div className="group relative aspect-[4/4.8] overflow-hidden rounded-[1.6rem] border border-white/75 bg-navy shadow-[0_1.5rem_3.5rem_rgba(19,27,43,0.2)] transition-[box-shadow,transform] duration-300 hover:-translate-y-[5px] hover:shadow-[0_2rem_4.5rem_rgba(19,27,43,0.27)] max-[760px]:aspect-[4/4.3] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
              <img
                className="block size-full object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                src={image}
                alt="Jatin Kumar"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-[0.65rem] bg-gradient-to-t from-black/85 via-black/30 to-transparent px-5 pb-5 pt-10 text-[0.85rem] font-semibold text-white">
                <span
                  className="size-[0.55rem] shrink-0 rounded-full bg-light shadow-[0_0_0_0.25rem_rgba(207,234,224,0.2)]"
                  aria-hidden="true"
                />
                <span>Curious by nature. Builder by choice.</span>
              </div>
            </div>
            <div
              className="absolute -right-0 -top-4 -z-10 size-28 rotate-12 rounded-3xl border border-lightblue/40"
              aria-hidden="true"
            />
          </div>

          <article
            className={`rounded-3xl border border-navy/10 bg-white/80 p-[clamp(1.5rem,4vw,3rem)] shadow-[0_1.5rem_4rem_rgba(19,27,43,0.1)] backdrop-blur transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-[0_2rem_4.5rem_rgba(19,27,43,0.16)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${revealClass} delay-[220ms]`}
          >
            <p className="mb-[0.9rem] text-xs font-bold uppercase tracking-[0.16em] text-lightblue">
              A little about me
            </p>
            <h2 className="mb-[1.4rem] text-[clamp(1.7rem,3vw,2.35rem)] font-bold leading-[1.15] tracking-[-0.045em] text-navy">
              Turning ideas into useful experiences.
            </h2>
            <p className="mb-4 text-[0.98rem] leading-[1.8] text-black/80">
              I hold a Bachelor of Technology in Aeronautical Engineering and
              bring that same problem-solving mindset to full-stack and AI
              development. I build end-to-end applications with React, Next.js,
              Node.js, Express, relational and NoSQL databases, and generative
              AI tools like LangChain.
            </p>
            <p className="mb-0 text-[0.98rem] leading-[1.8] text-black/80">
              I’m motivated by technology that solves real-world problems and
              eager to contribute to impactful software products. Away from the
              keyboard, you’ll find me playing cricket, listening to music, or
              exploring what’s next in tech.
            </p>

            <div className="my-[1.8rem] h-px bg-navy/15" />

            <div>
              <h3 className="mb-[0.9rem] text-[0.88rem] font-bold text-black">
                What I work with
              </h3>
              <ul
                className="m-0 flex list-none flex-wrap gap-[0.55rem] p-0"
                aria-label="Technical skills"
              >
                {skills.map((skill) => (
                  <li
                    className="rounded-full border border-lightblue/20 bg-light/50 px-[0.8rem] py-[0.55rem] text-[0.8rem] font-semibold text-navy transition-[background-color,color,transform] duration-200 hover:-translate-y-0.5 hover:bg-navy hover:text-white motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                    key={skill}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default About;
