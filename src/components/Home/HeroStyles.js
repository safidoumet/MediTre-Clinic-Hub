import styled from 'styled-components';

export const HeroContainer = styled.section`
  background: linear-gradient(135deg, #1f2278 0%, #0284c7 100%);
  color: white;
  padding: 100px 0 60px;
  min-height: 600px;
  display: flex;
  align-items: center;

  @media (max-width: 768px) {
    padding: 60px 0 40px;
    min-height: auto;
  }
`;

export const HeroContent = styled.div`
  animation: slideInLeft 0.8s ease-out;

  @keyframes slideInLeft {
    from {
      opacity: 0;
      transform: translateX(-50px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
`;

export const HeroTitle = styled.h1`
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 1rem;
  line-height: 1.2;
  color: white;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

export const HeroSubtitle = styled.p`
  font-size: 1.2rem;
  margin-bottom: 1rem;
  color: #ffd89b;
  font-weight: 600;
`;

export const HeroButton = styled.a`
  display: inline-block;
  background-color: #f97316;
  color: white;
  padding: 15px 40px;
  border-radius: 8px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  margin-top: 2rem;

  &:hover {
    background-color: #ea580c;
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
  }
`;

export const HeroImage = styled.div`
  animation: slideInRight 0.8s ease-out;

  img {
    width: 100%;
    max-width: 100%;
  }

  @keyframes slideInRight {
    from {
      opacity: 0;
      transform: translateX(50px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @media (max-width: 768px) {
    margin-top: 2rem;
  }
`;

