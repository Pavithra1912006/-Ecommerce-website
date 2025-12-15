import React from 'react';
import TopBanner from '../../components/TopBanner/TopBanner';
import Banner from '../../components/Banner/Banner';
import ProductCard from '../../components/ProductCard/ProductCard';
import { Container, Section, SectionTitle, ProductGrid, CategorySection, CategoryGrid, CategoryCard, CategoryImage, CategoryName, OffersSection, OfferCard, OfferTitle, OfferText, BrandsSection, BrandGrid, BrandCard, QuoteSection, QuoteText, QuoteAuthor } from './Home.styles';

const Home = () => {
  const featuredProducts = [
    { 
      id: 1, 
      name: 'The Ordinary Vitamin C Suspension 23%', 
      price: 1299, 
      rating: 4.5, 
      brand: 'The Ordinary',
      category: 'serum',
      image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300&h=300&fit=crop&crop=center'
    },
    { 
      id: 2, 
      name: 'CeraVe Hyaluronic Acid Serum', 
      price: 899, 
      rating: 4.7, 
      brand: 'CeraVe',
      category: 'serum',
      image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=300&h=300&fit=crop&crop=center'
    },
    { 
      id: 3, 
      name: 'Paula\'s Choice Retinol Treatment', 
      price: 1599, 
      rating: 4.3, 
      brand: 'Paula\'s Choice',
      category: 'treatment',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop&crop=center'
    },
    { 
      id: 4, 
      name: 'The INKEY List Niacinamide 10%', 
      price: 999, 
      rating: 4.6, 
      brand: 'The INKEY List',
      category: 'serum',
      image: 'https://static.vecteezy.com/system/resources/thumbnails/011/032/757/small_2x/massage-roller-for-the-face-made-of-rose-quartz-with-bottles-of-cosmetic-oil-or-serum-on-a-blue-background-the-concept-of-skin-care-at-home-24k-gold-serum-and-rose-water-for-face-treatment-photo.jpg'
    },
    { 
      id: 5, 
      name: 'Neutrogena Hydra Boost Water Gel', 
      price: 799, 
      rating: 4.4, 
      brand: 'Neutrogena',
      category: 'moisturizer',
      image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300&h=300&fit=crop&crop=center'
    },
    { 
      id: 6, 
      name: 'La Roche-Posay Anthelios SPF 60', 
      price: 1199, 
      rating: 4.8, 
      brand: 'La Roche-Posay',
      category: 'sunscreen',
      image: 'https://th.bing.com/th/id/OIP.nZWOSR4xuocO1bPEfLAl5wHaE8?w=214&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1'
    }
  ];

  const categories = [
    { name: 'Cleansers', image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=200&h=200&fit=crop' },
    { name: 'Serums', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=200&h=200&fit=crop' },
    { name: 'Moisturizers', image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=200&h=200&fit=crop' },
    { name: 'Sunscreens', image: 'https://www.bing.com/th/id/OIP.-ov04EQxd9ABnZdWyLpvbwHaFi?w=221&h=211&c=8&rs=1&qlt=90&o=6&cb=ucfimg1&dpr=1.3&pid=3.1&rm=2&ucfimg=1' },
    { name: 'Treatments', image: 'https://th.bing.com/th/id/OIP.YLwR8C4HQrdu21DqBo3w3QHaHa?w=149&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1' },
    { name: 'Masks', image: 'https://th.bing.com/th?q=Face+Masks+Skin+Care&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&dpr=1.3&pid=InlineBlock&rm=3&ucfimg=1&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247' }
  ];

  const offers = [
    { title: 'Free Shipping', text: 'On orders above ₹999' },
    { title: '30-Day Returns', text: 'Easy returns & exchanges' },
    { title: 'Expert Advice', text: 'Skincare consultation available' }
  ];

  const brands = [
    'The Ordinary', 'CeraVe', 'Neutrogena', 'La Roche-Posay', 'Paula\'s Choice', 'The INKEY List'
  ];

  return (
    <Container>
      <Banner />
      <TopBanner />
      
      <OffersSection>
        {offers.map((offer, index) => (
          <OfferCard key={index}>
            <OfferTitle>{offer.title}</OfferTitle>
            <OfferText>{offer.text}</OfferText>
          </OfferCard>
        ))}
      </OffersSection>

      <CategorySection>
        <SectionTitle>Shop by Category</SectionTitle>
        <CategoryGrid>
          {categories.map((category, index) => (
            <CategoryCard key={index}>
              <CategoryImage src={category.image} alt={category.name} />
              <CategoryName>{category.name}</CategoryName>
            </CategoryCard>
          ))}
        </CategoryGrid>
      </CategorySection>

      <Section>
        <SectionTitle>Best Sellers</SectionTitle>
        <ProductGrid>
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ProductGrid>
      </Section>

      <BrandsSection>
        <SectionTitle>Popular Brands</SectionTitle>
        <BrandGrid>
          {brands.map((brand, index) => (
            <BrandCard key={index}>{brand}</BrandCard>
          ))}
        </BrandGrid>
      </BrandsSection>

      <QuoteSection>
        <QuoteText>"Invest in your skin. It is going to represent you for a very long time."</QuoteText>
        <QuoteAuthor>- Linden Tyler</QuoteAuthor>
      </QuoteSection>
    </Container>
  );
};

export default Home;