import { useState } from 'react';
import { ContactContainer, ContactTitle, ContactGrid, FormContainer, ContactInfo, InfoItem } from './ContactStyles';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will contact you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <ContactContainer id="contact">
      <div className="container">
        <ContactTitle className="text-center mb-5">
          <h2>Contact Us</h2>
          <p>Get in touch with our healthcare professionals</p>
        </ContactTitle>
        <ContactGrid>
          <FormContainer>
            <h4>Send Us a Message</h4>
            <form onSubmit={handleSubmit}>
              <div className="form-group mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Your Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group mb-3">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Your Email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group mb-3">
                <input
                  type="tel"
                  className="form-control"
                  placeholder="Your Phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group mb-3">
                <textarea
                  className="form-control"
                  placeholder="Your Message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-100">Send Message</button>
            </form>
          </FormContainer>
          <ContactInfo>
            <h4>Contact Information</h4>
            <InfoItem>
              <h6>📍 Address</h6>
              <p>123 Medical Street, Health City, HC 12345</p>
            </InfoItem>
            <InfoItem>
              <h6>📞 Phone</h6>
              <p>(+963) 997 987 219</p>
            </InfoItem>
            <InfoItem>
              <h6>✉️ Email</h6>
              <p>info@meditrehealth.com</p>
            </InfoItem>
            <InfoItem>
              <h6>🕐 Working Hours</h6>
              <p>Monday - Friday: 9:00 AM - 6:00 PM<br/>Saturday: 10:00 AM - 4:00 PM<br/>Sunday: Closed</p>
            </InfoItem>
          </ContactInfo>
        </ContactGrid>
      </div>
    </ContactContainer>
  );
};

export default Contact;

