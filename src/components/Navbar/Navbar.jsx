import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Nav, Logo, NavLinks, CartIcon, CartCount } from './Navbar.styles';

const Navbar = () => {
  const cartItems = useSelector(state => state.cart.items);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <Nav>
      <Logo>
        <Link to="/">GlowCart</Link>
      </Logo>
      <NavLinks>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/login">Login</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/cart">
          <CartIcon>
            🛒
            {cartCount > 0 && <CartCount>{cartCount}</CartCount>}
          </CartIcon>
        </Link>
      </NavLinks>
    </Nav>
  );
};

export default Navbar;