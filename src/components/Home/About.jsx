import { AboutContainer, AboutContent, AboutTitle, AboutText, AboutFeatures, FeatureItem } from './AboutStyles';

const About = () => {
  return (
    <AboutContainer id="about">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <img src="https://images.unsplash.com/photo-1576091160675-3a674c4941b9?w=500&h=400&fit=crop" alt="About Us" width="100%" />
          </div>
          <div className="col-lg-6">
            <AboutContent>
              <AboutTitle>About MediTre Health Center</AboutTitle>
              <AboutText>
                We are a leading healthcare provider dedicated to delivering exceptional patient care. Our state-of-the-art facilities and experienced medical professionals ensure the highest standard of treatment.
              </AboutText>
              <AboutFeatures>
                <FeatureItem>
                  <h4>✓ Expert Doctors</h4>
                  <p>Highly qualified and experienced medical professionals</p>
                </FeatureItem>
                <FeatureItem>
                  <h4>✓ Modern Equipment</h4>
                  <p>Latest medical technology and diagnostic tools</p>
                </FeatureItem>
                <FeatureItem>
                  <h4>✓ Patient Care</h4>
                  <p>Comprehensive care with personalized treatment plans</p>
                </FeatureItem>
              </AboutFeatures>
            </AboutContent>
          </div>
        </div>
      </div>
    </AboutContainer>
  );
};

export default About;

