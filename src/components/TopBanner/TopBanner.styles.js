import styled, { keyframes } from 'styled-components';

const scroll = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-100%); }
`;

export const TopBannerContainer = styled.div`
  background: #f8bbd9;
  color: #333;
  padding: 2rem 0;
  overflow: hidden;
  white-space: nowrap;
`;

export const ScrollingText = styled.div`
  font-size: 1.8rem;
  font-weight: 700;
  letter-spacing: 2px;
  animation: ${scroll} 30s linear infinite;
  display: inline-block;
`;