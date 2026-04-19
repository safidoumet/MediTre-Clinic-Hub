import styled from 'styled-components';

export const ServicesContainer = styled.section`
  padding: 80px 0;
  background-color: white;

  @media (max-width: 768px) {
    padding: 60px 0;
  }
`;

export const ServicesTitle = styled.div`
  h2 {
    color: #1f2278;
    font-size: 2.5rem;
    margin-bottom: 1rem;
    font-weight: 700;
  }

  p {
    color: #666;
    font-size: 1.1rem;
  }

  @media (max-width: 768px) {
    h2 {
      font-size: 2rem;
    }
  }
`;

export const ServiceGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const ServiceCard = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 0;
  overflow: hidden;
  transition: all 0.3s ease;
  border: 2px solid transparent;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 24px rgba(31, 34, 120, 0.15);
    border-color: #0284c7;
  }
`;

export const ServiceImage = styled.div`
  width: 100%;
  height: 200px;
  overflow: hidden;
  background: linear-gradient(135deg, #1f2278 0%, #0284c7 100%);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }

  ${ServiceCard}:hover & img {
    transform: scale(1.08);
  }
`;

export const ServiceIcon = styled.div`
  font-size: 3rem;
  margin-top: 1.5rem;
  text-align: center;
`;

export const ServiceName = styled.h4`
  color: #1f2278;
  font-size: 1.3rem;
  margin: 0.5rem 0;
  font-weight: 600;
  text-align: center;
`;

export const ServiceDesc = styled.p`
  color: #666;
  font-size: 1rem;
  line-height: 1.6;
  text-align: center;
  padding: 0 1.5rem;
  margin-bottom: 0.5rem;
`;

export const ServiceDetails = styled.p`
  color: #666;
  font-size: 0.95rem;
  padding: 0 1.5rem 1.5rem;
  text-align: center;
  margin: 0;
`;

