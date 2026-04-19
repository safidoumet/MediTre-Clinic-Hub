import { FooterContainer, FooterContent, FooterSection, FooterBottom, FooterLink } from './FooterStyles';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <FooterContainer>
      <FooterContent>
        <div className="container">
          <div className="row mb-4">
            <div className="col-md-3 col-sm-6 mb-4">
              <FooterSection>
                <h5>MediTre Health</h5>
                <p>Providing comprehensive healthcare solutions for a healthier community.</p>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                  <a href="#" style={{ fontSize: '1.5rem', color: '#fff' }}><FaFacebook /></a>
                  <a href="#" style={{ fontSize: '1.5rem', color: '#fff' }}><FaTwitter /></a>
                  <a href="#" style={{ fontSize: '1.5rem', color: '#fff' }}><FaInstagram /></a>
                  <a href="#" style={{ fontSize: '1.5rem', color: '#fff' }}><FaLinkedin /></a>
                </div>
              </FooterSection>
            </div>
            <div className="col-md-3 col-sm-6 mb-4">
              <FooterSection>
                <h5>Quick Links</h5>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  <li><FooterLink href="#about">About Us</FooterLink></li>
                  <li><FooterLink href="#services">Services</FooterLink></li>
                  <li><FooterLink href="#doctors">Our Doctors</FooterLink></li>
                  <li><FooterLink href="#blog">Blog</FooterLink></li>
                </ul>
              </FooterSection>
            </div>
            <div className="col-md-3 col-sm-6 mb-4">
              <FooterSection>
                <h5>Services</h5>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  <li><FooterLink href="#services">Cardiology</FooterLink></li>
                  <li><FooterLink href="#services">Pediatrics</FooterLink></li>
                  <li><FooterLink href="#services">Neurology</FooterLink></li>
                  <li><FooterLink href="#services">Orthopedics</FooterLink></li>
                </ul>
              </FooterSection>
            </div>
            <div className="col-md-3 col-sm-6 mb-4">
              <FooterSection>
                <h5>Contact</h5>
                <p>📍 123 Medical Street<br/>Health City, HC 12345</p>
                <p>📞 (+963) 997 987 219<br/>✉️ info@meditrehealth.com</p>
              </FooterSection>
            </div>
          </div>
        </div>
      </FooterContent>
      <FooterBottom>
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <p>&copy; {currentYear} MediTre Health Center. All rights reserved.</p>
            </div>
            <div className="col-md-6 text-end">
              <a href="#" style={{ color: '#fff', marginRight: '1rem' }}>Privacy Policy</a>
              <a href="#" style={{ color: '#fff' }}>Terms of Service</a>
            </div>
          </div>
        </div>
      </FooterBottom>
    </FooterContainer>
  );
};

export default Footer;

