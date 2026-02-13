import { useState } from 'react';
import './ContactSection.css';

const EMAIL = 'vachanashreetabole24@gmail.com';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Message from ${name || 'Portfolio visitor'}`);
    const body = encodeURIComponent(
      `${message}\n\n---\nFrom: ${name}\nEmail: ${email}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-inner">
        <h2 className="contact-heading">
          <span className="contact-heading-line">LET'S MAKE</span>
          <span className="contact-heading-line">IT HAPPEN</span>
        </h2>
        <form className="contact-form" onSubmit={handleSubmit}>
          <h3 className="contact-form-title">Say Hello</h3>
          <input
            type="text"
            placeholder="Drop a name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="contact-input"
            aria-label="Your name"
          />
          <input
            type="email"
            placeholder="Wanna hear back? Add your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="contact-input"
            aria-label="Your email"
          />
          <textarea
            placeholder="Say hello or drop a note..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="contact-textarea"
            rows={4}
            aria-label="Your message"
          />
          <button type="submit" className="contact-btn">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
