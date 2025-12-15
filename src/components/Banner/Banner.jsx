import React from 'react';
import { BannerContainer, Content, Title, Subtitle, CTAButton, Quote } from './Banner.styles';

const Banner = () => {
  return (
    <BannerContainer>
      <Content>
        <Quote>"Beautiful skin requires commitment, not a miracle"</Quote>
        <Title>Glow Naturally, Shine Confidently</Title>
        <Subtitle>Transform your skin with science-backed skincare solutions</Subtitle>
        <CTAButton>Discover Your Glow</CTAButton>
      </Content>
    </BannerContainer>
  );
};

export default Banner;