import { ArrowUp, ArrowUpRight, Download } from "lucide-react";

import landscape from "@/assets/milford-sound.webp";
import { ProjectIcon } from "@/components/ProjectIcon";
import projects from "@/data/projects.json";

const GITHUB = "https://github.com/Ember2819";

function Hero() {
  return (
    <header className="hero" id="top">
      <div className="landscape" aria-hidden="true">
        <img className="scene" src={landscape} width="1280" height="853" fetchPriority="high" alt="" />
      </div>
      <div className="wrap hero-content">
        <nav aria-label="Main">
          <svg className="monogram" viewBox="0 0 60 32" fill="currentColor" role="img" aria-label="OT">
            <g transform="translate(9) skewX(-16)">
              <path fillRule="evenodd" d="M0 15C0 5 5 0 15 0s15 5 15 15v2c0 10-5 15-15 15S0 27 0 17zm10 3c0 4 1 6 5 6s5-2 5-6v-4c0-4-1-6-5-6s-5 2-5 6z" />
              <path d="M26 1h26v8h-8v22H34V9h-8Z" />
            </g>
          </svg>
          <a href="#projects">Projects</a>
          <a href={GITHUB}>GitHub <ArrowUpRight size={17} /></a>
        </nav>
        <div className="intro">
          <h1>Olen <span>Thompson</span></h1>
          <p>I build music apps and Linux tools.</p>
        </div>
      </div>
    </header>
  );
}

function Project({ project }: { project: (typeof projects)[number] }) {
  const { repo, description, release } = project;
  const name = repo.split("/")[1];
  const url = `https://github.com/${repo}`;

  return (
    <li className="project">
      <ProjectIcon name={name} />
      <div className="details">
        <h3><a href={url}>{name}<ArrowUpRight size={19} /></a></h3>
        <p>{description}</p>
      </div>
      {release && (
        <a
          className="release"
          href={`${url}/releases/latest`}
          aria-label={`${name} ${release} on GitHub Releases`}
        >
          {release}<Download size={15} />
        </a>
      )}
    </li>
  );
}

function App() {
  return (
    <>
      <Hero />
      <main id="projects" className="wrap">
        <div className="section-heading">
          <h2>Projects</h2>
          <a href={`${GITHUB}?tab=repositories`}>All repositories <ArrowUpRight size={16} /></a>
        </div>
        <ul>
          {projects.map((project) => <Project key={project.repo} project={project} />)}
        </ul>
      </main>
      <footer className="wrap">
        <a href={GITHUB}>@Ember2819</a>
        <a href="#top">Back to top <ArrowUp size={15} /></a>
      </footer>
    </>
  );
}

export default App;
