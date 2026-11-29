export default function Resume() {
  return (
    <section id="resume" className="band--ink">
      <div className="container grid12">
        <div className="resume__text">
          <h2>Resume</h2>
          <p className="lead">
            View or download my detailed resume for a complete overview of my qualifications
          </p>
          <p className="label">Resume PDF, updated July 2026</p>
          <div className="resume__actions">
            <a href="/abhinanthCV.pdf" download className="btn">
              Download resume
            </a>
            <a href="/abhinanthCV.pdf" target="_blank" rel="noopener noreferrer" className="btn btn--quiet">
              Open in new tab
            </a>
          </div>
        </div>

        <figure className="resume__frame">
          <iframe src="/abhinanthCV.pdf#toolbar=0&navpanes=0" title="Resume Preview" loading="lazy" />
        </figure>
      </div>
    </section>
  );
}
