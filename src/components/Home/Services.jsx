import { services } from '../../data/services';
import { ServicesContainer, ServicesTitle, ServiceGrid, ServiceCard, ServiceIcon, ServiceName, ServiceDesc, ServiceImage } from './ServicesStyles';

const Services = () => {
  return (
    <ServicesContainer id="services">
      <div className="container">
        <ServicesTitle className="text-center mb-5">
          <h2>Our Services</h2>
          <p>Comprehensive healthcare services tailored for you</p>
        </ServicesTitle>
        <ServiceGrid>
          {services.map((service) => (
            <ServiceCard key={service.id}>
              <ServiceImage>
                <img src={service.image} alt={service.title} />
              </ServiceImage>
              <ServiceIcon>{service.icon}</ServiceIcon>
              <ServiceName>{service.title}</ServiceName>
              <ServiceDesc>{service.description}</ServiceDesc>
              <p style={{ marginTop: '1rem', fontSize: '0.95rem', color: '#666' }}>{service.details}</p>
            </ServiceCard>
          ))}
        </ServiceGrid>
      </div>
    </ServicesContainer>
  );
};

export default Services;

