import React from 'react';
import { TopBannerContainer, ScrollingText } from './TopBanner.styles';

const TopBanner = () => {
  const text = 'SALE IS LIVE! FREE SHIPPING ON ALL ORDERS | ';
  
  return (
    <TopBannerContainer>
      <ScrollingText>
        {text.repeat(10)}
      </ScrollingText>
    </TopBannerContainer>
  );
};

export default TopBanner;