import styled from 'styled-components';

export const ContactContainer = styled.section`
  padding: 80px 0;
  background-color: white;

  @media (max-width: 768px) {
    padding: 60px 0;
  }
`;

export const ContactTitle = styled.div`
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

export const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: start;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

export const FormContainer = styled.div`
  background: #f9f9f1;
  padding: 2rem;
  border-radius: 12px;

  h4 {
    color: #1f2278;
    margin-bottom: 1.5rem;
    font-size: 1.3rem;
    font-weight: 600;
  }

  .form-control {
    border: 2px solid #e0e0e0;
    border-radius: 8px;
    padding: 0.75rem 1rem;
    font-size: 1rem;
    transition: all 0.3s ease;

    &:focus {
      border-color: #0284c7;
      box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.1);
    }
  }

  button {
    background: linear-gradient(135deg, #1f2278 0%, #0284c7 100%);
    color: white;
    border: none;
    padding: 0.75rem 1.5rem;
    border-radius: 8px;
    font-weight: 600;
    transition: all 0.3s ease;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 16px rgba(31, 34, 120, 0.2);
    }
  }
`;

export const ContactInfo = styled.div`
  h4 {
    color: #1f2278;
    margin-bottom: 2rem;
    font-size: 1.3rem;
    font-weight: 600;
  }
`;

export const InfoItem = styled.div`
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 2px solid #e0e0e0;

  &:last-child {
    border-bottom: none;
    margin-bottom: 0;
    padding-bottom: 0;
  }

  h6 {
    color: #1f2278;
    margin-bottom: 0.5rem;
    font-weight: 600;
    font-size: 1.1rem;
  }

  p {
    color: #666;
    margin: 0;
    line-height: 1.6;
  }
`;

