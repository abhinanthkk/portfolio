import { resumeData } from '@/data/resume';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="head">
          <h2>Experience</h2>
          <p className="lead">My internship experiences and contributions to real-world products</p>
        </div>

        <ol className="rows">
          {resumeData.experiences.map((exp) => (
            <li key={exp.id} className="grid12">
              <div className="rows__when">
                <span>
                  {exp.startDate === exp.endDate ? exp.startDate : `${exp.startDate} to ${exp.endDate}`}
                </span>
                <span>{exp.location}</span>
              </div>

              <div className="rows__what">
                <h3>{exp.role}</h3>
                <p className="rows__org">{exp.company}</p>
                <ul className="prose-list">
                  {exp.responsibilities.map((resp) => (
                    <li key={resp}>{resp}</li>
                  ))}
                </ul>
                <p className="stack">{exp.technologies.join(', ')}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
