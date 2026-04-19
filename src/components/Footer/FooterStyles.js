import styled from 'styled-components';

export const FooterContainer = styled.footer`
  background: linear-gradient(135deg, #1f2278 0%, #0284c7 100%);
  color: white;
`;

export const FooterContent = styled.div`
  padding: 3rem 0 2rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);

  @media (max-width: 768px) {
    padding: 2rem 0 1rem;
  }
`;

export const FooterSection = styled.div`
  h5 {
    color: #ffd89b;
    margin-bottom: 1.5rem;
    font-weight: 600;
    font-size: 1.1rem;
  }

  p {
    color: rgba(255, 255, 255, 0.8);
    font-size: 0.95rem;
    line-height: 1.6;
    margin-bottom: 0.5rem;
  }

  ul li {
    margin-bottom: 0.5rem;
  }
`;

export const FooterLink = styled.a`
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  transition: all 0.3s ease;
  display: inline-block;

  &:hover {
    color: #ffd89b;
    transform: translateX(5px);
  }
`;

export const FooterBottom = styled.div`
  padding: 2rem 0;
  text-align: center;
  background: rgba(0, 0, 0, 0.1);

  p, a {
    color: rgba(255, 255, 255, 0.8);
    font-size: 0.9rem;
    margin: 0;
  }

  a {
    text-decoration: none;
    transition: color 0.3s ease;

    &:hover {
      color: #ffd89b;
    }
  }
`;

