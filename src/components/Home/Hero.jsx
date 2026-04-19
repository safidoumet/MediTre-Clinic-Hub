import { HeroContainer, HeroContent, HeroTitle, HeroSubtitle, HeroButton, HeroImage } from './HeroStyles';

const Hero = () => {
  return (
    <HeroContainer>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <HeroContent>
              <HeroSubtitle>We Provide All Health Care Solution</HeroSubtitle>
              <HeroTitle>Protect Your Health And Take Care Of Your Well-being</HeroTitle>
              <p>Experience world-class healthcare with our team of dedicated professionals. We're committed to providing comprehensive medical services tailored to your needs.</p>
              <HeroButton href="#services">Explore Our Services</HeroButton>
            </HeroContent>
          </div>
          <div className="col-lg-6">
            <HeroImage>
              <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=500&fit=crop" alt="Healthcare" />
            </HeroImage>
          </div>
        </div>
      </div>
    </HeroContainer>
  );
};

export default Hero;

