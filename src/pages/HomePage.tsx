import {
  Hero,
  About,
  Skills,
  Projects,
  Experience,
  Education,
  Certifications,
  Resume,
  Contact,
} from '@/components/sections';

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <Projects />
      <About />
      <Skills />
      <Experience />
      <Education />
      <Certifications />
      <Resume />
      <Contact />
    </main>
  );
}
