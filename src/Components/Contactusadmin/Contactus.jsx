import React from 'react';
import './Contact.css';
import { Icon } from '@iconify/react';

export default function Contactus() {
  const yawarWhatsapp = 'https://wa.me/923001234567'; // Replace with Yawar's actual WhatsApp number

  return (
    <>
      <div className="contact-container">
        <h2 className="contact-title">Get in Touch with Admin</h2>
        <p className="contact-subtitle">We're here to help and answer any question you might have.</p>

        <div className="contact-form-box">
          <form className="contact-form">
            <div className="form-group">
              <label>Your Name</label>
              <input type="text" placeholder="Enter your name" required />
            </div>

            <div className="form-group">
              <label>Your Email</label>
              <input type="email" placeholder="Enter your email" required />
            </div>

            <div className="form-group">
              <label>Subject</label>
              <input type="text" placeholder="Enter subject" required />
            </div>

            <div className="form-group">
              <label>Message</label>
              <textarea rows="5" placeholder="Write your message here..." required></textarea>
            </div>

            <button type="submit" className="send-btn">Send Message</button>
          </form>
        </div>
      </div>

      {/* Fixed WhatsApp Button */}
      <a href={yawarWhatsapp} target="_blank" rel="noopener noreferrer" className="whatsapp-button">
        <Icon icon="ic:baseline-whatsapp" width="32" height="32" />
      </a>
    </>
  );
}
