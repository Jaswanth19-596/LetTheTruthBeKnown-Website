import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useRateLimit } from '../context/RateLimitContext';
import { useScrollReveal } from '../hooks/useAnimations';
import './Contact.css';

const Contact = () => {
  useScrollReveal();
  const { checkAndRegister } = useRateLimit();

  const location = useLocation();
  const [letterOpen, setLetterOpen] = useState(() => location.hash === '#thank-you');
  const [previousLocation, setPreviousLocation] = useState(location);
  if (location !== previousLocation) {
    setPreviousLocation(location);
    if (location.hash === '#thank-you') setLetterOpen(true);
  }
  useEffect(() => {
    if (location.hash === '#thank-you') {
      document.getElementById('thank-you')?.scrollIntoView();
    }
  }, [location]);

  const letterInnerRef = useRef(null);
  const [letterHeight, setLetterHeight] = useState(0);

  useEffect(() => {
    const inner = letterInnerRef.current;
    // Measure the full manuscript, even while the outer paper is rolled up.
    // Font loading and responsive wrapping can both change its natural height.
    const measureLetter = () => setLetterHeight(inner.getBoundingClientRect().height);
    measureLetter();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measureLetter);
      return () => window.removeEventListener('resize', measureLetter);
    }
    const observer = new ResizeObserver(measureLetter);
    observer.observe(inner);
    return () => observer.disconnect();
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState({ submitting: false, submitted: false, error: null });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Enforce rate limiting for form submissions
    if (!checkAndRegister('form_submission')) {
      setStatus({ submitting: false, submitted: false, error: "Too many submissions. Please wait before trying again." });
      return;
    }

    setStatus({ submitting: true, submitted: false, error: null });

    try {
      const response = await fetch("https://formsubmit.co/ajax/penpapershare@gmail.com", {

        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: 'New Gospel Site Contact Message'
        })
      });

      if (response.ok) {
        setStatus({ submitting: false, submitted: true, error: null });
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error("Failed to send message. Please try again.");
      }
    } catch (err) {
      setStatus({ submitting: false, submitted: false, error: err.message });
    }
  };
  
  return (
    <div className="contact-page">
      {/* Hero */}
      <section className="page-hero contact-hero">
        <div className="container">
          <div className="page-hero-content">
            <span className="section-badge">Get in Touch</span>
            <h1>Contact <span className="gradient-text">Us</span></h1>
            <p>We'd love to hear from you. Reach out with questions, prayer requests, or partnership inquiries.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Info */}
            <div className="contact-info">
              <h2>Get in <span className="gradient-text">Touch</span></h2>
              <p>Whether you have questions about our materials, need prayer, or want to partner with us in spreading the Gospel, we'd love to hear from you.</p>

              <div className="contact-methods">
                <div className="contact-method">
                  <div className="method-details">
                    <h4>Email</h4>
                    <p><a href="mailto:info@letthetruthbeknown.org">info@letthetruthbeknown.org</a></p>
                  </div>
                </div>
                
                <div className="contact-method">
                  <div className="method-details">
                    <h4>Website</h4>
                    <p><a href="https://www.letthetruthbeknown.org">www.letthetruthbeknown.org</a></p>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="method-details">
                    <h4>Ministry</h4>
                    <p>Serving Jesus Christ in Africa and beyond.</p>
                  </div>
                </div>
              </div>

              <div className="contact-verse">
                <p>"How beautiful are the feet of them that preach the gospel of peace, and bring glad tidings of good things!"</p>
                <span>— Romans 10:15</span>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-card">
              <h3>Send us a Message</h3>

              {status.submitted ? (
                <div className="form-success-alert">
                  <div className="success-icon" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '48px', height: '48px', background: 'rgba(74, 86, 41, 0.1)', color: 'var(--olive-dark)', borderRadius: '50%', fontSize: '1.5rem', marginBottom: '1rem' }}>✓</div>
                  <h4>Thank You!</h4>
                  <p>Your message has been sent successfully. We will get back to you soon.</p>
                  <button className="btn btn-outline-small" style={{ marginTop: '1rem' }} onClick={() => setStatus(prev => ({ ...prev, submitted: false }))}>
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  {status.error && (
                    <div className="form-error-message" style={{ color: 'var(--scarlet)', marginBottom: '1rem', fontSize: '0.9rem' }}>
                      {status.error}
                    </div>
                  )}
                  
                  <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" placeholder="Your name" value={formData.name} onChange={handleChange} required />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" placeholder="your@email.com" value={formData.email} onChange={handleChange} required />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea id="message" rows="5" placeholder="Your message..." value={formData.message} onChange={handleChange} required></textarea>
                  </div>
                  
                  <button type="submit" className="btn btn-primary btn-full" disabled={status.submitting}>
                    {status.submitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>


      {/* A personal letter from Peter */}
      <section id="thank-you" className="thank-you-section section" aria-labelledby="thank-you-heading">
        <div className="container">
          <article
            className={`thank-you-letter${letterOpen ? ' is-open' : ''}`}
          >
            <header className="thank-you-letter-header">
              <h2 id="thank-you-heading">
                <button
                  type="button"
                  className="thank-you-letter-trigger"
                  aria-expanded={letterOpen}
                  aria-controls="thank-you-letter-content"
                  onClick={() => setLetterOpen(open => !open)}
                >
                  Thank you for visiting
                  <span className="thank-you-letter-hint">
                    {letterOpen ? 'Roll up letter' : 'Open a personal note from Peter Morris'}
                  </span>
                </button>
              </h2>
            </header>
            <div
              id="thank-you-letter-content"
              className="thank-you-letter-content"
              style={{ '--letter-height': `${letterHeight}px` }}
              inert={!letterOpen}
              aria-hidden={!letterOpen}
            >
              <div className="thank-you-letter-sheet">
                <div className="thank-you-letter-inner" ref={letterInnerRef}>
            <div className="thank-you-letter-body">
              <header className="thank-you-letter-byline">
                <p>A personal note from</p>
                <p className="thank-you-letter-name">Peter Morris</p>
                <p>Missionary to Kenya, East Africa.</p>
              </header>
              <p className="thank-you-letter-lead">I hope you enjoyed our site.</p>
              <p>Our simple purpose is to <strong>help you understand the truth of God's Word</strong> amid the confusion and deception in Christianity today. There is a spiritual battle going on, and each of us is part of it. <strong>Your eternal destiny matters.</strong></p>
              <p>If you haven't been saved, I hope these materials help you understand that <em className="thank-you-letter-scripture">“now is the day of salvation”</em> (2 Corinthians 6:2, KJV), and that you will <strong>turn to Jesus Christ and call upon Him to be saved</strong> (Romans 10:13, KJV).</p>
              <p>Jesus said, <em className="thank-you-letter-scripture">“Go ye therefore, and teach all nations”</em> (Matthew 28:19, KJV). I hope you will tell someone about His saving grace:</p>

              <blockquote>
                <p>“For by grace are ye saved through faith; and that not of yourselves: it is the gift of God: Not of works, lest any man should boast.”</p>
                <cite>Ephesians 2:8–9 (KJV)</cite>
              </blockquote>

              <p>And His gift of eternal life:</p>
              <blockquote>
                <p>“For the wages of sin is death; but the gift of God is eternal life through Jesus Christ our Lord”</p>
                <cite>Romans 6:23 (KJV)</cite>
              </blockquote>
              <p>Jesus Christ said,</p>
              <blockquote>
                <p>“I am the way, the truth, and the life: no man cometh unto the Father, but by me”</p>
                <cite>John 14:6 (KJV)</cite>
              </blockquote>
              <p>Please take time to read the materials available here and search the Scriptures for yourself, as the Bereans did:</p>

              <blockquote>
                <p>“And the brethren immediately sent away Paul and Silas by night unto Berea: who coming thither went into the synagogue of the Jews. These were more noble than those in Thessalonica, in that they received the word with all readiness of mind, and <strong>searched the scriptures daily, whether those things were so.</strong> Therefore many of them believed; also of honourable women which were Greeks, and of men, not a few.”</p>
                <cite>Acts 17:10–12 (KJV)</cite>
              </blockquote>
            </div>

            <footer className="thank-you-letter-signature">
              <p>God bless you.</p>
              <p>In His service,</p>
              <p className="thank-you-letter-name">Peter Morris</p>
              <p className="thank-you-letter-role">Missionary</p>
              <p className="thank-you-letter-role">Born October 25, 1954</p>
              <p className="thank-you-letter-role">Saved October 31, 1991</p>
            </footer>
            <div className="thank-you-letter-gospel">
              <Link to="/seeking-truth" className="btn btn-primary">Read and understand the Gospel</Link>
            </div>
                  <button
                    type="button"
                    className="thank-you-letter-close"
                    onClick={() => {
                      setLetterOpen(false);
                      document.querySelector('.thank-you-letter-trigger')?.focus({ preventScroll: true });
                    }}
                  >
                    Roll up letter
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
};

export default Contact;
