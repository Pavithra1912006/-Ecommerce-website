import React from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/cartSlice';
import { Container, ProductImage, ProductInfo, Title, Price, Rating, Description, AddButton } from './ProductDetails.styles';

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const products = {
    1: { id: 1, name: 'The Ordinary Vitamin C Suspension 23%', price: 1299, rating: 4.5, image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&h=500&fit=crop', description: 'A powerful antioxidant serum that brightens skin and reduces signs of aging. Contains 23% Vitamin C for maximum effectiveness.', ingredients: 'Vitamin C, Hyaluronic Acid, Vitamin E, Ferulic Acid' },
    2: { id: 2, name: 'CeraVe Hyaluronic Acid Serum', price: 899, rating: 4.7, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&h=500&fit=crop', description: 'Intense hydration serum with hyaluronic acid for plump, moisturized skin.', ingredients: 'Hyaluronic Acid, Ceramides, Vitamin B5' },
    3: { id: 3, name: 'Paula\'s Choice Retinol Treatment', price: 1599, rating: 4.3, image: 'https://www.bing.com/th/id/OIP.16flVHcEceAQroFfbu6k2gHaE8?w=292&h=211&c=8&rs=1&qlt=90&o=6&cb=ucfimg1&dpr=1.3&pid=3.1&rm=2&ucfimg=1', description: 'Anti-aging retinol treatment that reduces fine lines and improves skin texture.', ingredients: 'Retinol, Peptides, Antioxidants' },
    4: { id: 4, name: 'The INKEY List Niacinamide 10%', price: 999, rating: 4.6, image: 'https://static.vecteezy.com/system/resources/thumbnails/011/032/757/small_2x/massage-roller-for-the-face-made-of-rose-quartz-with-bottles-of-cosmetic-oil-or-serum-on-a-blue-background-the-concept-of-skin-care-at-home-24k-gold-serum-and-rose-water-for-face-treatment-photo.jpg', description: 'Controls oil production and minimizes pores with 10% Niacinamide.', ingredients: 'Niacinamide, Zinc PCA' },
    5: { id: 5, name: 'Neutrogena Hydra Boost Water Gel', price: 799, rating: 4.4, image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop', description: 'Lightweight water gel moisturizer for instant hydration.', ingredients: 'Hyaluronic Acid, Olive Extract' },
    6: { id: 6, name: 'La Roche-Posay Anthelios SPF 60', price: 1199, rating: 4.8, image: 'https://th.bing.com/th/id/OIP.nZWOSR4xuocO1bPEfLAl5wHaE8?w=214&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1', description: 'Broad-spectrum sunscreen with SPF 60 protection.', ingredients: 'Zinc Oxide, Titanium Dioxide, Antioxidants' }
  };

  const product = products[parseInt(id)] || products[1];

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <Container>
      <ProductImage src={product.image} alt={product.name} />
      <ProductInfo>
        <Title>{product.name}</Title>
        <Price>₹{product.price}</Price>
        <Rating>⭐ {product.rating} (124 reviews)</Rating>
        <Description>{product.description}</Description>
        <Description><strong>Ingredients:</strong> {product.ingredients}</Description>
        <AddButton onClick={handleAddToCart}>Add to Cart</AddButton>
      </ProductInfo>
    </Container>
  );
};

export default ProductDetails;