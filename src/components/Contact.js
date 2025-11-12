import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <h2 className="section-title">Contact Us</h2>
      <div className="contact-info">
        <div className="contact-item">
          <strong>Address:</strong> Kalyani Near Anukul More,Nadia 741235
        </div>
        <div className="contact-item">
          <strong>Phone:</strong> (+91) 123-4567-89
        </div>
        <div className="contact-item">
          <strong>Email:</strong> info@eatventures.com
        </div>
        <div className="contact-item">
          <strong>Hours:</strong><br />
          Monday - Thursday: 11:00 AM - 10:00 PM<br />
          Friday - Saturday: 11:00 AM - 11:00 PM<br />
          Sunday: 10:00 AM - 9:00 PM
        </div>
      </div>
    </section>
  );
};

export default Contact;