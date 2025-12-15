import styled from 'styled-components';

export const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
`;

export const CartItem = styled.div`
  display: grid;
  grid-template-columns: 100px 1fr auto auto;
  gap: 1rem;
  align-items: center;
  padding: 1rem;
  border-bottom: 1px solid #eee;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    text-align: center;
  }
`;

export const ItemImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
`;

export const ItemInfo = styled.div``;

export const ItemName = styled.h3`
  margin: 0 0 0.5rem 0;
  font-size: 1.1rem;
`;

export const ItemPrice = styled.p`
  margin: 0;
  color: #e91e63;
  font-weight: bold;
`;

export const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  button {
    width: 30px;
    height: 30px;
    border: 1px solid #ddd;
    background: white;
    cursor: pointer;
    border-radius: 4px;
    
    &:hover {
      background: #f5f5f5;
    }
  }
  
  span {
    min-width: 30px;
    text-align: center;
  }
`;

export const RemoveButton = styled.button`
  padding: 0.5rem 1rem;
  background: #dc3545;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  
  &:hover {
    background: #c82333;
  }
`;

export const Summary = styled.div`
  margin-top: 2rem;
  padding: 2rem;
  background: #f8f9fa;
  border-radius: 8px;
  text-align: center;
`;

export const CheckoutButton = styled.button`
  padding: 1rem 2rem;
  background: #e91e63;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  margin-top: 1rem;
  
  &:hover {
    background: #c2185b;
  }
`;

export const EmptyCart = styled.div`
  text-align: center;
  font-size: 1.5rem;
  color: #666;
  margin-top: 4rem;
`;