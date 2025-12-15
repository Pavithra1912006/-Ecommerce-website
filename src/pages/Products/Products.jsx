import React, { useState } from "react";
import ProductCard from "../../components/ProductCard/ProductCard";
import {
  Container,
  FilterSection,
  ProductsSection,
  FilterButton,
  ProductGrid,
  SortSelect,
} from "./Products.styles";

const Products = () => {
  const [sortBy, setSortBy] = useState("name");
  const [filterBy, setFilterBy] = useState("all");

  const products = [
    {
      id: 1,
      name: "The Ordinary Vitamin C Suspension 23%",
      price: 1299,
      rating: 4.5,
      category: "serum",
      brand: "The Ordinary",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQIC-IiD3crCYtWNmQy7qhFMKhSKaB4Rd-9Q&s",
    },
    {
      id: 2,
      name: "CeraVe Hyaluronic Acid Serum",
      price: 899,
      rating: 4.7,
      category: "serum",
      brand: "CeraVe",
      image:
        "https://media.istockphoto.com/id/1496614896/photo/smiling-mixed-race-young-woman-applying-moisturizer-on-her-face-in-bathroom.jpg?s=612x612&w=0&k=20&c=DdbqA5fEhFJ6J2sdLKW30X5lct1LCZ-Hc0u455kMSTE=",
    },
    {
      id: 3,
      name: "Paula's Choice Retinol Treatment",
      price: 1599,
      rating: 4.3,
      category: "treatment",
      brand: "Paula's Choice",
      image:
        "https://www.bing.com/th/id/OIP.16flVHcEceAQroFfbu6k2gHaE8?w=292&h=211&c=8&rs=1&qlt=90&o=6&cb=ucfimg1&dpr=1.3&pid=3.1&rm=2&ucfimg=1",
    },
    {
      id: 4,
      name: "The INKEY List Niacinamide 10%",
      price: 999,
      rating: 4.6,
      category: "serum",
      brand: "The INKEY List",
      image:
        "https://images-cdn.ubuy.co.in/668c9f2e46025e3f5c3f5a85-fankiway-beauty-skincare-gift-set.jpg",
    },
    {
      id: 5,
      name: "Neutrogena Hydra Boost Water Gel",
      price: 799,
      rating: 4.4,
      category: "moisturizer",
      brand: "Neutrogena",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQ0CcfjMIixudU5J68VhjRyeBeGJg6jBGeQg&s",
    },
    {
      id: 6,
      name: "La Roche-Posay Anthelios SPF 60",
      price: 1199,
      rating: 4.8,
      category: "sunscreen",
      brand: "La Roche-Posay",
      image:
        "https://charyaayurveda.com/cdn/shop/files/SkinCare-Combo.jpg?v=1754740681",
    },
    {
      id: 7,
      name: "Cetaphil Gentle Skin Cleanser",
      price: 599,
      rating: 4.2,
      category: "cleanser",
      brand: "Cetaphil",
      image:
        "https://houseofbeautyindia.com/cdn/shop/files/HOB_Multivitamin_Nourish_Night_Cream_2.jpg?v=1744283724&width=1080",
    },
    {
      id: 8,
      name: "Olay Regenerist Micro-Sculpting Cream",
      price: 1899,
      rating: 4.5,
      category: "moisturizer",
      brand: "Olay",
      image:
        "https://ayurtejayurvedic.com/wp-content/uploads/2021/09/Ayurvedic-_Beauty_care.jpg",
    },
  ];

  const filteredProducts = products.filter(
    (product) => filterBy === "all" || product.category === filterBy
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price") return a.price - b.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return a.name.localeCompare(b.name);
  });

  return (
    <Container>
      <FilterSection>
        <div>
          <FilterButton
            active={filterBy === "all"}
            onClick={() => setFilterBy("all")}
          >
            All
          </FilterButton>
          <FilterButton
            active={filterBy === "serum"}
            onClick={() => setFilterBy("serum")}
          >
            Serums
          </FilterButton>
          <FilterButton
            active={filterBy === "moisturizer"}
            onClick={() => setFilterBy("moisturizer")}
          >
            Moisturizers
          </FilterButton>
          <FilterButton
            active={filterBy === "sunscreen"}
            onClick={() => setFilterBy("sunscreen")}
          >
            Sunscreen
          </FilterButton>
          <FilterButton
            active={filterBy === "cleanser"}
            onClick={() => setFilterBy("cleanser")}
          >
            Cleansers
          </FilterButton>
        </div>
        <SortSelect value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="name">Sort by Name</option>
          <option value="price">Sort by Price</option>
          <option value="rating">Sort by Rating</option>
        </SortSelect>
      </FilterSection>

      <ProductsSection>
        <ProductGrid>
          {sortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ProductGrid>
      </ProductsSection>
    </Container>
  );
};

export default Products;
