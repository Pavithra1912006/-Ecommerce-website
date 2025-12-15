import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '../../store/cartSlice';
import { Container, Form, Section, Title, Input, OrderSummary, Item, Total, PlaceOrderButton } from './Checkout.styles';

const Checkout = () => {
  const { items, total } = useSelector(state => state.cart);
  const dispatch = useDispatch();
  const [address, setAddress] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: ''
  });

  const handleInputChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value
    });
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    alert('Order placed successfully!');
    dispatch(clearCart());
  };

  return (
    <Container>
      <Form onSubmit={handlePlaceOrder}>
        <Section>
          <Title>Shipping Address</Title>
          <Input
            name="name"
            placeholder="Full Name"
            value={address.name}
            onChange={handleInputChange}
            required
          />
          <Input
            name="email"
            type="email"
            placeholder="Email"
            value={address.email}
            onChange={handleInputChange}
            required
          />
          <Input
            name="phone"
            placeholder="Phone Number"
            value={address.phone}
            onChange={handleInputChange}
            required
          />
          <Input
            name="address"
            placeholder="Address"
            value={address.address}
            onChange={handleInputChange}
            required
          />
          <Input
            name="city"
            placeholder="City"
            value={address.city}
            onChange={handleInputChange}
            required
          />
          <Input
            name="pincode"
            placeholder="Pincode"
            value={address.pincode}
            onChange={handleInputChange}
            required
          />
        </Section>
        
        <OrderSummary>
          <Title>Order Summary</Title>
          {items.map(item => (
            <Item key={item.id}>
              <span>{item.name} x {item.quantity}</span>
              <span>₹{(item.price * item.quantity).toFixed(2)}</span>
            </Item>
          ))}
          <Total>
            <strong>Total: ₹{total.toFixed(2)}</strong>
          </Total>
          <PlaceOrderButton type="submit">Place Order</PlaceOrderButton>
        </OrderSummary>
      </Form>
    </Container>
  );
};

export default Checkout;