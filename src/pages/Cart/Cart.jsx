import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { removeFromCart, updateQuantity } from '../../store/cartSlice';
import { Container, CartItem, ItemImage, ItemInfo, ItemName, ItemPrice, QuantityControls, RemoveButton, Summary, CheckoutButton, EmptyCart } from './Cart.styles';

const Cart = () => {
  const { items, total } = useSelector(state => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity > 0) {
      dispatch(updateQuantity({ id, quantity: newQuantity }));
    }
  };

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (items.length === 0) {
    return (
      <Container>
        <EmptyCart>Your cart is empty</EmptyCart>
      </Container>
    );
  }

  return (
    <Container>
      <h1>Shopping Cart</h1>
      {items.map(item => (
        <CartItem key={item.id}>
          <ItemImage src={item.image} alt={item.name} />
          <ItemInfo>
            <ItemName>{item.name}</ItemName>
            <ItemPrice>₹{item.price}</ItemPrice>
          </ItemInfo>
          <QuantityControls>
            <button onClick={() => handleQuantityChange(item.id, item.quantity - 1)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => handleQuantityChange(item.id, item.quantity + 1)}>+</button>
          </QuantityControls>
          <RemoveButton onClick={() => handleRemove(item.id)}>Remove</RemoveButton>
        </CartItem>
      ))}
      <Summary>
        <h2>Total: ₹{total.toFixed(2)}</h2>
        <CheckoutButton onClick={handleCheckout}>Proceed to Checkout</CheckoutButton>
      </Summary>
    </Container>
  );
};

export default Cart;