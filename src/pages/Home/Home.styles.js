import styled from 'styled-components';

export const Container = styled.div`
  min-height: 100vh;
`;

export const Section = styled.section`
  padding: 3rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

export const SectionTitle = styled.h2`
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 3rem;
  color: #333;
  font-weight: 700;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 3px;
    background: linear-gradient(90deg, #e91e63, #f06292);
    border-radius: 2px;
  }
`;

export const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2.5rem;
  margin-top: 2rem;
`;

export const OffersSection = styled.section`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  margin-bottom: 2rem;
`;

export const OfferCard = styled.div`
  background: linear-gradient(135deg, #fff, #f8f9fa);
  padding: 2rem;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 4px 15px rgba(0,0,0,0.08);
  border: 1px solid #e9ecef;
  transition: transform 0.3s;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

export const OfferTitle = styled.h3`
  color: #e91e63;
  margin-bottom: 0.5rem;
  font-size: 1.3rem;
  font-weight: 600;
`;

export const OfferText = styled.p`
  color: #666;
  font-size: 0.95rem;
`;

export const CategorySection = styled.section`
  padding: 3rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
  background: #f8f9fa;
  border-radius: 20px;
  margin-bottom: 3rem;
`;

export const CategoryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 2rem;
`;

export const CategoryCard = styled.div`
  background: white;
  border-radius: 15px;
  padding: 1.5rem;
  text-align: center;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  transition: all 0.3s;
  cursor: pointer;
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 8px 25px rgba(0,0,0,0.15);
  }
`;

export const CategoryImage = styled.img`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 1rem;
`;

export const CategoryName = styled.h4`
  color: #333;
  font-weight: 600;
  font-size: 1.1rem;
`;

export const BrandsSection = styled.section`
  padding: 3rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
  background: linear-gradient(135deg, #e91e63, #f06292);
  border-radius: 20px;
  margin-bottom: 3rem;
  
  ${SectionTitle} {
    color: white;
    
    &::after {
      background: white;
    }
  }
`;

export const BrandGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
`;

export const BrandCard = styled.div`
  background: rgba(255,255,255,0.95);
  padding: 1.5rem;
  border-radius: 12px;
  text-align: center;
  font-weight: 600;
  color: #333;
  transition: all 0.3s;
  
  &:hover {
    background: white;
    transform: scale(1.05);
  }
`;

export const QuoteSection = styled.section`
  background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), 
              url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYHUtUhMKyeZ506v0MwZGaUYGBvAFPSGQwuw&s') center/cover;
  color: white;
  padding: 4rem 2rem;
  text-align: center;
  margin: 3rem 0;
`;

export const QuoteText = styled.h2`
  font-size: 2.2rem;
  font-style: italic;
  margin-bottom: 1rem;
  font-weight: 400;
  line-height: 1.4;
  
  @media (max-width: 768px) {
    font-size: 1.8rem;
  }
`;

export const QuoteAuthor = styled.p`
  font-size: 1.1rem;
  opacity: 0.9;
  font-weight: 300;
`;