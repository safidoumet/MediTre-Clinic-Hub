import styled from 'styled-components';

export const DoctorsContainer = styled.section`
  padding: 80px 0;
  background-color: #f9f9f1;

  @media (max-width: 768px) {
    padding: 60px 0;
  }
`;

export const DoctorsTitle = styled.div`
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

export const DoctorGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2.5rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

export const DoctorCard = styled.div`
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 12px 28px rgba(31, 34, 120, 0.2);
  }
`;

export const DoctorImage = styled.div`
  width: 100%;
  height: 300px;
  overflow: hidden;
  background: linear-gradient(135deg, #1f2278 0%, #0284c7 100%);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const DoctorInfo = styled.div`
  padding: 1.5rem;
`;

export const DoctorName = styled.h4`
  color: #1f2278;
  font-size: 1.3rem;
  margin-bottom: 0.5rem;
  font-weight: 600;
`;

export const DoctorSpec = styled.p`
  color: #0284c7;
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
`;

export const DoctorRating = styled.p`
  color: #f97316;
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: 1rem;
`;

