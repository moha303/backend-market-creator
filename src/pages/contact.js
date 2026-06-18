import React, { useState } from 'react';
import '../style/Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
localStorage.setItem("nav","show");
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your form submission logic here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-container">
      <div className="contact-hero">
        <h1>Contact <span>Us</span></h1>
        <p>We'd love to hear from you</p>
      </div>

      <div className="contact-content">
        <div className="contact-info-section">
          

          <div className="info-card">
            <div className="info-icon">📞</div>
            <h3>Call Us</h3>
            <p>+(216) 27970342<br />+(216) 26 879 342</p>
          </div>

          <div className="info-card">
            <div className="info-icon">✉️</div>
            <h3>Email Us</h3>
            <p>benbrahimmohyeddine@gmail.com<br />support@MarketCreator.com</p>
          </div>

        
        </div>

        <div className="contact-form-section">
          <div className="form-container">
            <h2>Send Us a Message</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                Send Message ✉️
              </button>
            </form>
          </div>

          <div className="map-container">
            <h3>Find Us Here</h3>
            <div className="map-placeholder">
              <div className="map-icon">🗺️</div>
              <p>Interactive Map Will Load Here</p>
              <small>123 Market Street, Downtown City</small>
            </div>
          </div>
        </div>

        <div className="social-section">
          <h3>Connect With Us</h3>
          <div className="social-links">
            <a href="#" className="social-link">📘 Facebook</a>
            <a href="#" className="social-link">📸 Instagram</a>
            <a href="#" className="social-link">🐦 Twitter</a>
            <a href="#" className="social-link">💼 LinkedIn</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;