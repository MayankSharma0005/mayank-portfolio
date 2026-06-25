import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser'; // Imported EmailJS SDK
import './Contact.css';

const GithubIcon: React.FC<{ size?: number; className?: string }> = ({ size = 20, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon: React.FC<{ size?: number; className?: string }> = ({ size = 20, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const Contact: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<FormState> = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!form.subject.trim()) newErrors.subject = 'Subject is required';
    if (!form.message.trim()) newErrors.message = 'Message is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Dynamic parameters matching your EmailJS HTML template variables
    const templateParams = {
      name: form.name,
      email: form.email,
      subject: form.subject,
      message: form.message,
    };

    emailjs
      .send(
        'service_tl4cl2e',    // Replace with your EmailJS Service ID
        'template_xjkwipr',   // Replace with your EmailJS Template ID
        templateParams,
        'YlKVCytYBmy8OIL69'     // Replace with your EmailJS Public Key
      )
      .then(
        (response) => {
          console.log('SUCCESS!', response.status, response.text);
          setIsSubmitting(false);
          setSubmitSuccess(true);
          setToastMessage('Thank you! Your message has been sent directly to my Gmail.');
          setForm({ name: '', email: '', subject: '', message: '' });

          // Clear success toast notifications after 5 seconds
          setTimeout(() => {
            setSubmitSuccess(false);
            setToastMessage('');
          }, 5000);
        },
        (error) => {
          console.error('FAILED...', error);
          setIsSubmitting(false);
          alert('Oops! Something went wrong while delivering the email. Please try again.');
        }
      );
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="ambient-glow contact-glow"></div>

      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">Get in Touch</h2>
          <p className="section-subtitle">
            Have a project in mind, an opportunity, or just want to connect? Drop a message!
          </p>
        </div>

        <div className="contact-grid">
          {/* Contact Details Card */}
          <div className="contact-info reveal reveal-delay-1">
            <h3 className="contact-heading">Contact Information</h3>
            <p className="contact-info-desc">
              Feel free to reach out via email or connect with me on social platforms. I will get back to you as soon as possible.
            </p>

            <div className="contact-details-list">
              <div className="contact-detail-item glass-panel">
                <div className="contact-detail-icon">
                  <Mail size={20} />
                </div>
                <div className="contact-detail-content">
                  <span className="contact-detail-label">Email Me</span>
                  <a href="mailto:sharmamayank4463@gmail.com" className="contact-detail-value">
                    sharmamayank4463@gmail.com
                  </a>
                </div>
              </div>

              <div className="contact-detail-item glass-panel">
                <div className="contact-detail-icon">
                  <MapPin size={20} />
                </div>
                <div className="contact-detail-content">
                  <span className="contact-detail-label">Location</span>
                  <span className="contact-detail-value">
                    Noida sec-63, Uttar Pradesh, India
                  </span>
                </div>
              </div>
            </div>

            <div className="contact-social-section">
              <h4 className="social-section-title">Connect on Socials</h4>
              <div className="contact-social-icons">
                <a href="https://github.com/MayankSharma0005" target="_blank" rel="noopener noreferrer" className="contact-social-btn" aria-label="GitHub">
                  <GithubIcon size={20} />
                </a>
                
                <a href="https://www.linkedin.com/in/mayanksharma2141" target="_blank" rel="noopener noreferrer" className="contact-social-btn" aria-label="LinkedIn">
                  <LinkedinIcon size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form Card */}
          <div className="contact-form-container glass-panel reveal reveal-delay-2">
            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className={`form-input ${errors.name ? 'invalid' : ''}`}
                    placeholder="John Doe"
                    disabled={isSubmitting}
                  />
                  {errors.name && (
                    <span className="error-message">
                      <AlertCircle size={12} /> {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className={`form-input ${errors.email ? 'invalid' : ''}`}
                    placeholder="john@example.com"
                    disabled={isSubmitting}
                  />
                  {errors.email && (
                    <span className="error-message">
                      <AlertCircle size={12} /> {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="form-label">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className={`form-input ${errors.subject ? 'invalid' : ''}`}
                  placeholder="Inquiry about..."
                  disabled={isSubmitting}
                />
                {errors.subject && (
                  <span className="error-message">
                    <AlertCircle size={12} /> {errors.subject}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  className={`form-input form-textarea ${errors.message ? 'invalid' : ''}`}
                  placeholder="Write your message here..."
                  disabled={isSubmitting}
                ></textarea>
                {errors.message && (
                  <span className="error-message">
                    <AlertCircle size={12} /> {errors.message}
                  </span>
                )}
              </div>

              <button
                type="submit"
                className="btn btn-primary form-submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>Sending Message...</>
                ) : (
                  <>
                    Send Message <Send size={16} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Success Toast Notification */}
      {submitSuccess && (
        <div className="success-toast glass-panel">
          <CheckCircle size={20} className="toast-success-icon" />
          <span>{toastMessage}</span>
        </div>
      )}
    </section>
  );
};