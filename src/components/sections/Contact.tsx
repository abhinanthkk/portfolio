import { useState, FormEvent } from 'react';
import { resumeData } from '@/data/resume';
const API_ENDPOINT = '/api/contact';

const contactDetails = [
  {
    label: 'Email',
    value: resumeData.contact.email,
    href: `mailto:${resumeData.contact.email}`,
  },
  {
    label: 'Phone',
    value: resumeData.contact.phone,
    href: `tel:${resumeData.contact.phone}`,
  },
  {
    label: 'Location',
    value: resumeData.contact.location,
    href: undefined,
  },
];

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (
      !formState.name.trim() ||
      !formState.email.trim() ||
      !formState.subject.trim() ||
      !formState.message.trim()
    ) {
      setErrorMessage('Please fill in all fields.');
      setStatus('error');
      return;
    }

    setStatus('sending');
    setErrorMessage('');

    const payload = {
      name: formState.name.trim(),
      email: formState.email.trim(),
      subject: formState.subject.trim(),
      message: formState.message.trim(),
    };

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 25000);

      const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body.error || `Server responded with status ${response.status}`);
      }

      setStatus('sent');
      setFormState({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      setErrorMessage(
        err instanceof Error && err.name === 'AbortError'
          ? 'Request timed out. Please try again.'
          : err instanceof Error && err.message
            ? err.message
            : 'Unable to send message.',
      );
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section section--l">
      <div className="container">
        <div className="head">
          <h2>Let&apos;s connect</h2>
          <p className="lead">
            Have a question or want to work together? I&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid12">
          <div className="contact__info">
            <p>
              Feel free to reach out. I&apos;m always open to discussing new projects,
              creative ideas, or opportunities to be part of your vision.
            </p>

            <dl>
              {contactDetails.map((detail) => (
                <div key={detail.label}>
                  <dt className="label">{detail.label}</dt>
                  <dd>
                    {detail.href ? (
                      <a href={detail.href} className="link">
                        {detail.value}
                      </a>
                    ) : (
                      detail.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div>
              <h4>Social profiles</h4>
              <div className="links" style={{ marginTop: 'var(--space-sm)' }}>
                <a href={resumeData.contact.github} target="_blank" rel="noopener noreferrer" className="link">
                  GitHub
                </a>
                <a href={resumeData.contact.linkedin} target="_blank" rel="noopener noreferrer" className="link">
                  LinkedIn
                </a>
                <a href={`mailto:${resumeData.contact.email}`} className="link">
                  Email
                </a>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="contact__form" noValidate aria-labelledby="form-title">
            <h3 id="form-title">Send a message</h3>

            <div className="pair">
              <div className="field">
                <label htmlFor="name">Your name</label>
                <input
                  type="text"
                  id="name"
                  autoComplete="name"
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                  required
                  className="input"
                />
              </div>

              <div className="field">
                <label htmlFor="email">Your email</label>
                <input
                  type="email"
                  id="email"
                  autoComplete="email"
                  value={formState.email}
                  onChange={(e) =>
                    setFormState({ ...formState, email: e.target.value })
                  }
                  required
                  className="input"
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                value={formState.subject}
                onChange={(e) =>
                  setFormState({ ...formState, subject: e.target.value })
                }
                required
                placeholder="Project collaboration"
                className="input"
              />
            </div>

            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                value={formState.message}
                onChange={(e) =>
                  setFormState({ ...formState, message: e.target.value })
                }
                required
                rows={5}
                placeholder="Tell me about your project or opportunity…"
                className="input"
              />
            </div>

            <div>
              <button
                type="submit"
                disabled={status === 'sending'}
                aria-busy={status === 'sending'}
                className="btn"
              >
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
            </div>

            <p
              className={`status${status === 'error' ? ' status--error' : status === 'sent' ? ' status--ok' : ''}`}
              role="status"
              aria-live="polite"
            >
              {status === 'sent' && 'Message sent successfully.'}
              {status === 'error' && (errorMessage || 'Unable to send message.')}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
