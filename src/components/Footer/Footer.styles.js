import styled from 'styled-components';

export const FooterContainer = styled.footer`
  background: #333;
  color: white;
  padding: 3rem 2rem 1rem;
  margin-top: 4rem;
`;

export const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`;

export const FooterSection = styled.div``;

export const FooterTitle = styled.h3`
  margin-bottom: 1rem;
  color: #e91e63;
`;

export const FooterText = styled.p`
  margin-bottom: 0.5rem;
  opacity: 0.8;
  cursor: pointer;
  
  &:hover {
    opacity: 1;
  }
`;