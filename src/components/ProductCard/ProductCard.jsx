import React from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addToCart } from '../../store/cartSlice';
import { Card, Image, Info, Title, Price, Rating, AddButton } from './ProductCard.styles';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    dispatch(addToCart(product));
  };

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <Card onClick={handleCardClick}>
      <Image src={product.image} alt={product.name} />
      <Info>
        <Title>{product.name}</Title>
        <Price>₹{product.price}</Price>
        <Rating>⭐ {product.rating}</Rating>
        <AddButton onClick={handleAddToCart}>Add to Cart</AddButton>
      </Info>
    </Card>
  );
};

export default ProductCard;