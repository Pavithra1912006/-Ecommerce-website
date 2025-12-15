import styled from 'styled-components';

export const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: #fff;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  position: sticky;
  top: 0;
  z-index: 100;
`;

export const Logo = styled.div`
  font-size: 1.8rem;
  font-weight: bold;
  color: #e91e63;
  
  a {
    text-decoration: none;
    color: inherit;
  }
`;

export const NavLinks = styled.div`
  display: flex;
  gap: 2rem;
  align-items: center;
  
  a {
    text-decoration: none;
    color: #333;
    font-weight: 500;
    transition: color 0.3s;
    
    &:hover {
      color: #e91e63;
    }
  }
`;

export const CartIcon = styled.div`
  position: relative;
  font-size: 1.5rem;
  cursor: pointer;
`;

export const CartCount = styled.span`
  position: absolute;
  top: -8px;
  right: -8px;
  background: #e91e63;
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: bold;
`;