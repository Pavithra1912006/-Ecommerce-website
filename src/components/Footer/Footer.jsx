import React from 'react';
import { FooterContainer, FooterContent, FooterSection, FooterTitle, FooterText } from './Footer.styles';

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterSection>
          <FooterTitle>GlowCart</FooterTitle>
          <FooterText>Premium skincare products for every skin type</FooterText>
        </FooterSection>
        <FooterSection>
          <FooterTitle>Quick Links</FooterTitle>
          <FooterText>About Us</FooterText>
          <FooterText>Contact</FooterText>
          <FooterText>Privacy Policy</FooterText>
        </FooterSection>
        <FooterSection>
          <FooterTitle>Customer Care</FooterTitle>
          <FooterText>Help Center</FooterText>
          <FooterText>Returns</FooterText>
          <FooterText>Shipping Info</FooterText>
        </FooterSection>
      </FooterContent>
    </FooterContainer>
  );
};

export default Footer;