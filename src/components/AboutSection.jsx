import './AboutSection.css';

const SUMMARY =
  'I am a passionate Full Stack Java Developer with hands-on experience in building scalable web applications and end-to-end digital solutions. I specialize in creating secure APIs, responsive user interfaces, and performance-optimized backend systems while focusing on clean architecture, maintainable code, and continuous learning to deliver impactful software products.';

const SKILLS = [
  'Build responsive and scalable web applications with modern web technologies',
  'Design and develop secure RESTful APIs and backend services',
  'Create intuitive, user-friendly frontend interfaces',
  'Optimize database performance and application efficiency',
  'Collaborate in Agile teams to deliver high-quality, reliable solutions',
];

export default function AboutSection() {
  return (
    <section id="about" className="about">
      <div className="about-inner">
        <div className="about-image-wrap">
          <img
            src="/about-photo.png"
            alt="Kanchana Tambole"
            className="about-image"
          />
        </div>
        <div className="about-content">
          <p className="about-label">About Me</p>
          <h2 className="about-title">
            <span className="about-title-accent">Passionate</span>, self-driven{' '}
            <span className="about-title-accent">Full Stack Developer</span>
          </h2>
          <p className="about-description">{SUMMARY}</p>
          <h3 className="about-subtitle">What I Do</h3>
          <ul className="about-skills">
            {SKILLS.map((skill, i) => (
              <li key={i}>
                <span className="about-check" aria-hidden="true">✓</span>
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
