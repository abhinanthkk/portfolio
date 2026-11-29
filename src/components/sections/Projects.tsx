import { projects } from '@/data/projects';
import type { Project } from '@/types';

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="links">
      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="link">
        Code on GitHub
      </a>
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="link">
          Live demo
        </a>
      )}
    </div>
  );
}

export default function Projects() {
  const [lead, ...rest] = projects;

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="head">
          <h2>Projects</h2>
          <p className="lead">
            A selection of projects that showcase my skills in full-stack development and AI
          </p>
        </div>

        <article id={`project-${lead.id}`} className="case grid12">
          <h3 className="case__title">{lead.title}</h3>

          <div className="case__body">
            <p className="lead">{lead.shortDescription}</p>
            <p>{lead.detailedDescription}</p>
            <p>
              <strong>Impact.</strong> {lead.impact}
            </p>
          </div>

          <aside className="case__aside">
            <dl>
              <div>
                <dt className="label">Field</dt>
                <dd>{lead.category}</dd>
              </div>
              <div>
                <dt className="label">Status</dt>
                <dd>{lead.status}, {lead.year}</dd>
              </div>
              <div>
                <dt className="label">Built with</dt>
                <dd className="stack">{lead.technologies.join(', ')}</dd>
              </div>
            </dl>
            <ProjectLinks project={lead} />
          </aside>

          <div className="case__lists grid12">
            <div>
              <h4>Key features</h4>
              <ul className="prose-list" style={{ marginTop: 'var(--space-md)' }}>
                {lead.keyFeatures.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Challenges</h4>
              <ul className="prose-list" style={{ marginTop: 'var(--space-md)' }}>
                {lead.challenges.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        <div className="more">
          <h3>More projects</h3>
          {rest.map((project) => (
            <details key={project.id} id={`project-${project.id}`}>
              <summary>
                <h4>{project.title}</h4>
                <span className="stack hide-s">{project.technologies.slice(0, 4).join(', ')}</span>
                <span className="label hide-s">
                  {project.category}, {project.year}
                </span>
                <span className="sign" aria-hidden="true">+</span>
              </summary>

              <div className="more__body grid12">
                <div>
                  <p className="lead">{project.shortDescription}</p>
                  <p>
                    <strong>Impact.</strong> {project.impact}
                  </p>
                  <p className="label">Status: {project.status}</p>
                  <ProjectLinks project={project} />
                </div>
                <div>
                  <h4>Key features</h4>
                  <ul className="prose-list">
                    {project.keyFeatures.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <p className="stack">{project.technologies.join(', ')}</p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
