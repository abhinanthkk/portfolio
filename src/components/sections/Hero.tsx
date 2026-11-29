import { resumeData } from '@/data/resume';
import { heroSocialLinks } from '@/data/socialLinks';
import { projects } from '@/data/projects';

const years = projects.map((p) => p.year);

/** Opens the matching project row below, so the index lands on its details. */
function openProject(id: string) {
  const row = document.getElementById(`project-${id}`);
  if (row instanceof HTMLDetailsElement) row.open = true;
}

export default function Hero() {
  const firstName = resumeData.name.split(' ')[0];

  return (
    <section id="home" className="hero">
      <div className="container grid12 hero__grid">
        <div className="hero__text">
          <h1>Hello, I&apos;m {firstName}.</h1>
          <p className="lead">
            {resumeData.titles[0]} working in Python, AI and full stack
          </p>

          <div className="hero__actions">
            <a href="/abhinanthCV.pdf" download className="btn">
              Download resume
            </a>
            <a href="#projects" className="btn btn--quiet">
              View projects
            </a>
          </div>

          <ul className="hero__social" aria-label="Elsewhere">
            {heroSocialLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  title={link.title}
                  className="link"
                  {...(link.external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  {...(link.id === 'email'
                    ? {
                        onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
                          e.preventDefault();
                          window.location.href = link.href;
                        },
                      }
                    : {})}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <figure className="hero__index">
          <figcaption className="label">
            Projects, {Math.min(...years)} to {Math.max(...years)}
          </figcaption>
          {projects.map((project) => (
            <a
              key={project.id}
              href={`#project-${project.id}`}
              onClick={() => openProject(project.id)}
              className="index-row"
            >
              <span className="index-row__title">{project.title}</span>
              <span className="index-row__meta">{project.category}</span>
              <span className="index-row__year">{project.year}</span>
            </a>
          ))}
        </figure>
      </div>
    </section>
  );
}
