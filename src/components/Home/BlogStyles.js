import styled from 'styled-components';

export const BlogContainer = styled.section`
  padding: 80px 0;
  background-color: #f9f9f1;

  @media (max-width: 768px) {
    padding: 60px 0;
  }
`;

export const BlogTitle = styled.div`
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

export const BlogGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2.5rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const BlogCard = styled.div`
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 24px rgba(31, 34, 120, 0.15);
  }
`;

export const BlogImage = styled.div`
  width: 100%;
  height: 200px;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }

  ${BlogCard}:hover & img {
    transform: scale(1.05);
  }
`;

export const BlogContent = styled.div`
  padding: 1.5rem;
`;

export const BlogCategory = styled.span`
  display: inline-block;
  background-color: #0284c7;
  color: white;
  padding: 0.4rem 0.8rem;
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
`;

export const BlogDate = styled.p`
  color: #999;
  font-size: 0.85rem;
  margin-bottom: 0.5rem;

  &::before {
    content: '📅 ';
  }
`;

export const BlogAuthor = styled.span`
  color: #666;
  font-size: 0.9rem;
  font-weight: 500;
`;

export const BlogFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;

  a {
    color: #0284c7;
    font-weight: 600;
    transition: all 0.3s ease;

    &:hover {
      color: #f97316;
      transform: translateX(5px);
    }
  }
`;

