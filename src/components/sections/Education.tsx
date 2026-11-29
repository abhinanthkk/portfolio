import { resumeData } from '@/data/resume';

export default function Education() {
  return (
    <section id="education" className="section section--s">
      <div className="container">
        <div className="head">
          <h2>Education</h2>
          <p className="lead">My educational journey and academic achievements</p>
        </div>

        <ol className="edu">
          {resumeData.education.map((edu) => (
            <li key={edu.id}>
              {edu.grade && <p className="edu__grade">{edu.grade}</p>}
              <h3>{edu.degree}</h3>
              <p>{edu.field}</p>
              <p className="rows__org">{edu.institution}</p>
              <p className="label">{edu.location}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
