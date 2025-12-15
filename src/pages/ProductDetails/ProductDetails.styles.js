import styled from 'styled-components';

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

export const ProductImage = styled.img`
  width: 100%;
  border-radius: 12px;
  box-shadow: 0 8px 25px rgba(0,0,0,0.1);
`;

export const ProductInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const Title = styled.h1`
  font-size: 2.5rem;
  color: #333;
  margin: 0;
  font-weight: 700;
`;

export const Price = styled.div`
  font-size: 2rem;
  color: #e91e63;
  font-weight: bold;
`;

export const Rating = styled.div`
  font-size: 1.1rem;
  color: #666;
`;

export const Description = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  color: #555;
`;

export const AddButton = styled.button`
  padding: 1rem 2rem;
  background: #e91e63;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.2rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
  margin-top: 1rem;
  
  &:hover {
    background: #c2185b;
  }
`;