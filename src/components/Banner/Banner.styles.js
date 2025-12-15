import styled from 'styled-components';

export const BannerContainer = styled.div`
  background: linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), 
              url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYHUtUhMKyeZ506v0MwZGaUYGBvAFPSGQwuw&s') center/cover;
  color: white;
  padding: 6rem 2rem;
  text-align: center;
  position: relative;
`;

export const Content = styled.div`
  max-width: 700px;
  margin: 0 auto;
  z-index: 2;
  position: relative;
`;

export const Quote = styled.p`
  font-size: 1.1rem;
  font-style: italic;
  margin-bottom: 1.5rem;
  opacity: 0.9;
  font-weight: 300;
`;

export const Title = styled.h1`
  font-size: 3.5rem;
  margin-bottom: 1.5rem;
  font-weight: 700;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

export const Subtitle = styled.p`
  font-size: 1.3rem;
  margin-bottom: 2.5rem;
  opacity: 0.95;
  font-weight: 400;
  line-height: 1.6;
`;

export const CTAButton = styled.button`
  padding: 1.2rem 3rem;
  background: linear-gradient(135deg, #e91e63, #f06292);
  color: white;
  border: none;
  border-radius: 50px;
  font-size: 1.2rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 15px rgba(233, 30, 99, 0.4);
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(233, 30, 99, 0.6);
  }
`;