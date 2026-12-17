import useScrollReveal from "../../hooks/useScrollReveal";

const projects = [
  {
    number: "01",
    title: "Spotify AI Memory Studio",
    date: "Aug 2026",
    liveUrl: "https://spotify-ai-memory-frontend.onrender.com/",
    githubUrl: "https://github.com/JatinKumarParashar/spotify_ai_memory",
    featured: true,
    summary:
      "A recommendation system combining long-term preference memory with graph constraints and semantic search.",
    highlights: [
      "Coordinated React, Express, and Python services across 8+ REST endpoints for asynchronous AI workflows and real-time state synchronization.",
      "Modeled four Neo4j entities with time-bounded properties so stale preferences decay automatically.",
      "Combined graph constraints with vector search across 500+ embeddings for contextual, flow-aware recommendations.",
    ],
    metrics: [
      { value: "500+", label: "embeddings" },
      { value: "8+", label: "REST endpoints" },
    ],
    technologies: ["React", "Express", "Python", "Neo4j", "GenAI", "LLMs", "REST APIs","MongoDB","LangChain", "Tailwind CSS","JWT"],
  },
  {
    number: "02",
    title: "Real-Time Chat Application",
    date: "Jul 2026",
    liveUrl: "https://real-time-chatapp-frontend-fbx5.onrender.com/",
    githubUrl: "https://github.com/JatinKumarParashar/real_time_chatapp",
    summary:
      "A secure messaging app with live presence, persistent chat history, and instant message delivery.",
    highlights: [
      "Used Socket.IO for live communication with JWT and bcrypt authentication.",
      "Built five React components and four Socket.IO handlers for auth, chat history, presence, and messaging.",
      "Designed two Sequelize models to manage MySQL users and persistent messages.",
    ],
    metrics: [
      { value: "4", label: "Socket.IO handlers" },
      { value: "2", label: "Sequelize models" },
    ],
    technologies: ["React", "Node.js", "Express", "Socket.IO", "MySQL", "JWT", "Sequelize", "Tailwind CSS"],
  },
  {
    number: "03",
    title: "E-Commerce Web Application",
    date: "May 2026",
    liveUrl: "https://jatinshop.netlify.app/",
    githubUrl: "https://github.com/JatinKumarParashar/e_commerce",
    summary:
      "A responsive shopping experience focused on fast product discovery and dependable checkout state.",
    highlights: [
      "Built a React 18, Vite, and Tailwind CSS SPA, cutting initial bundle build time by 45%.",
      "Added 500 ms debounced search, category filtering, and Redux/localStorage state across four checkout modules.",
      "Integrated external REST APIs with asynchronous data fetching and state synchronization.",
    ],
    metrics: [
      { value: "45%", label: "faster initial builds" },
      { value: "500 ms", label: "debounced search" },
    ],
    technologies: ["React", "Tailwind CSS", "Vite", "Redux", "REST APIs"],
  },
];

const ProjectLink = ({ label, href }) => {
  const linkClass =
    "flex min-w-0 items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold no-underline transition-[background-color,color,transform] duration-200";

  if (!href) {
    return (
      <span
        className={`${linkClass} cursor-not-allowed border-dashed border-navy/15 bg-white/40 text-navy/70`}
        aria-label={`${label} URL not set`}
      >
        <span>{label}</span>
        <span className="text-[0.65rem] font-medium uppercase tracking-wide text-black/50">
          Add URL
        </span>
      </span>
    );
  }

  return (
    <a
      className={`${linkClass} border-navy/10 bg-white text-navy hover:-translate-y-0.5 hover:bg-navy hover:text-white motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span>{label}</span>
      <span aria-hidden="true">↗</span>
    </a>
  );
};

const Projects = () => {
  const { sectionRef, isVisible } = useScrollReveal();
  const revealClass = `transition-[opacity,transform] duration-[650ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
    isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
  }`;

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[radial-gradient(ellipse_at_92%_10%,rgba(91,145,163,0.15),transparent_34rem),linear-gradient(180deg,rgba(255,255,255,0.35),transparent_20rem),var(--color-light)] px-6 py-[clamp(4rem,8vw,7.5rem)] text-black max-[760px]:px-5"
      aria-labelledby="projects-title"
    >
      <div className="mx-auto w-full max-w-[70rem]">
        <header className={`mb-[clamp(2.5rem,5vw,4rem)] max-w-[43rem] ${revealClass}`}>
          <p className="mb-[1.2rem] flex items-center gap-[0.7rem] text-xs font-bold uppercase tracking-[0.16em] text-lightblue">
            <span
              className="h-0.5 w-[1.7rem] rounded-sm bg-lightblue"
              aria-hidden="true"
            />
            Selected work
          </p>
          <h2
            id="projects-title"
            className="m-0 text-[clamp(2.25rem,5vw,3.8rem)] font-[750] leading-[1.08] tracking-[-0.06em] text-black"
          >
            Projects built to make an impact.
          </h2>
          <p className="mt-[1.2rem] text-[clamp(1rem,2vw,1.15rem)] leading-[1.7] text-navy">
            A few things I’ve engineered across AI, real-time communication,
            and e-commerce.
          </p>
        </header>

        <div className="grid grid-cols-2 gap-5 max-[760px]:grid-cols-1">
          {projects.map((project) => {
            const delayClass =
              project.number === "02"
                ? "delay-100"
                : project.number === "03"
                  ? "delay-[180ms]"
                  : "";
            const cardLayoutClass = project.featured
              ? "col-span-full grid grid-cols-[minmax(0,1.35fr)_minmax(14rem,0.65fr)] gap-x-[clamp(1.5rem,4vw,3rem)] gap-y-[1.4rem] bg-gradient-to-br from-white to-light/60 max-[760px]:col-span-1 max-[760px]:grid-cols-1"
              : "flex flex-col";

            return (
              <article
                key={project.number}
                className={`min-w-0 gap-6 rounded-[1.4rem] border border-navy/10 bg-white/80 p-[clamp(1.35rem,3vw,2rem)] shadow-[0_1rem_2.5rem_rgba(19,27,43,0.08)] transition-[box-shadow,transform] duration-300 hover:-translate-y-[5px] hover:shadow-[0_1.5rem_3.5rem_rgba(19,27,43,0.15)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${cardLayoutClass} ${revealClass} ${delayClass}`}
              >
                <div className="col-span-full flex items-center justify-between">
                  <span className="text-xs font-extrabold tracking-[0.14em] text-lightblue">
                    {project.number}
                  </span>
                  <span className="rounded-full border border-navy/10 bg-white/60 px-[0.7rem] py-[0.4rem] text-xs font-semibold text-navy">
                    {project.date}
                  </span>
                </div>

                <div className="min-w-0">
                  <h3 className="m-0 text-[clamp(1.35rem,2.6vw,1.8rem)] font-bold leading-[1.2] tracking-[-0.04em] text-navy">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-[0.93rem] leading-[1.65] text-black/75">
                    {project.summary}
                  </p>
                  <ul
                    className="mt-[1.2rem] grid list-none gap-3 p-0"
                    aria-label="Project highlights"
                  >
                    {project.highlights.map((highlight) => (
                      <li
                        className="relative pl-[1.1rem] text-[0.86rem] leading-[1.65] text-black/80"
                        key={highlight}
                      >
                        <span
                          className="absolute left-0 top-[0.62em] size-[0.4rem] rounded-full bg-lightblue"
                          aria-hidden="true"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <footer className="flex flex-col justify-between gap-5">
                  <ul
                    className="m-0 grid list-none grid-cols-2 gap-[0.6rem] p-0"
                    aria-label="Project metrics"
                  >
                    {project.metrics.map(({ value, label }) => (
                      <li
                        className="flex min-h-[4.5rem] flex-col justify-center rounded-[0.9rem] border border-lightblue/15 bg-light/50 px-3 py-[0.7rem]"
                        key={label}
                      >
                        <strong className="text-[1.15rem] tracking-[-0.03em] text-navy">
                          {value}
                        </strong>
                        <span className="mt-0.5 text-[0.7rem] leading-[1.35] text-black/70">
                          {label}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <ul
                    className="m-0 flex list-none flex-wrap gap-[0.45rem] p-0"
                    aria-label={`${project.title} technologies`}
                  >
                    {project.technologies.map((technology) => (
                      <li
                        className="rounded-full border border-navy/10 bg-white/70 px-[0.65rem] py-[0.42rem] text-[0.72rem] font-semibold text-navy transition-[background-color,color,transform] duration-200 hover:-translate-y-0.5 hover:bg-navy hover:text-white motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                        key={technology}
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>
                  <div className="grid grid-cols-2 gap-2">
                    <ProjectLink label="Live link" href={project.liveUrl} />
                    <ProjectLink label="GitHub" href={project.githubUrl} />
                  </div>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
