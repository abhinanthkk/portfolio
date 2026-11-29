import { resumeData } from '@/data/resume';

const highlights = [
  { label: 'Background', value: 'BE in Electronics & Communication Engineering' },
  { label: 'Focus', value: 'Full Stack Development & AI-Powered Solutions' },
  { label: 'Passion', value: 'Building scalable applications that solve real-world problems' },
  { label: 'Location', value: 'Tamil Nadu, India' },
];

export default function About() {
  const firstName = resumeData.name.split(' ')[0];

  return (
    <section id="about" className="band">
      <div className="container grid12">
        <figure className="letter__plate" data-slot="portrait" data-alt={`Portrait of ${resumeData.name}`}>
          <img
            src="/profile.jpeg"
            alt={`Portrait of ${resumeData.name}`}
            width={896}
            height={1195}
            loading="lazy"
            style={{ objectPosition: '50% 20%' }}
          />
        </figure>

        <div className="letter__text">
          <h2>About me</h2>
          <p>{resumeData.professionalSummary}</p>
          <p>{resumeData.careerObjective}</p>
          <p className="letter__sign">{firstName}</p>
        </div>

        <dl className="facts">
          {highlights.map((item) => (
            <div key={item.label}>
              <dt className="label">{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
          <div style={{ gridColumn: '1 / -1' }}>
            <dt className="label">Interests</dt>
            <dd>{resumeData.interests.join(', ')}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
