import { ArrowUp } from 'lucide-react';
import { resumeData } from '@/data/resume';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="grid12">
          <div className="footer__lead">
            <p className="footer__statement">Open to opportunities</p>
            <p className="footer__blurb">
              Software Developer passionate about building scalable web applications
              and AI-powered solutions.
            </p>
          </div>

          <div className="footer__cols">
            <div>
              <h4>Quick links</h4>
              <ul>
                {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map((link) => (
                  <li key={link}>
                    <a href={`#${link.toLowerCase()}`} className="link">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Connect</h4>
              <ul>
                <li>
                  <a href={resumeData.contact.github} target="_blank" rel="noopener noreferrer" className="link">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href={resumeData.contact.linkedin} target="_blank" rel="noopener noreferrer" className="link">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={`mailto:${resumeData.contact.email}`} className="link">
                    Email
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer__base">
          <p>
            <a href="#home" className="link">Abee!</a> Developed by Abhinanth K K &copy; {currentYear}
          </p>
          <button type="button" onClick={scrollToTop} className="icon-btn" aria-label="Scroll to top">
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
