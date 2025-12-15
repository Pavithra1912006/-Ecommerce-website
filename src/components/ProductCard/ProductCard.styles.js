import styled from 'styled-components';

export const Card = styled.div`
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  transition: transform 0.3s, box-shadow 0.3s;
  cursor: pointer;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(0,0,0,0.15);
  }
`;

export const Image = styled.img`
  width: 100%;
  height: 250px;
  object-fit: cover;
`;

export const Info = styled.div`
  padding: 1rem;
`;

export const Title = styled.h3`
  font-size: 1rem;
  margin: 0 0 0.5rem 0;
  color: #333;
  font-weight: 600;
`;

export const Price = styled.p`
  font-size: 1.2rem;
  font-weight: bold;
  color: #e91e63;
  margin: 0.5rem 0;
`;

export const Rating = styled.div`
  font-size: 0.9rem;
  color: #666;
  margin-bottom: 1rem;
`;

export const AddButton = styled.button`
  width: 100%;
  padding: 0.8rem;
  background: #e91e63;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
  
  &:hover {
    background: #c2185b;
  }
`;