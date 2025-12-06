import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Container, Product } from './styles';

const ProductList = ({ search, city }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function loadProducts() {
      const response = await api.get('/products');
      setProducts(response.data.products);
    }
    loadProducts();
  }, []);

  const handleFavorite = (productId) => {
    console.log(`Favorited product ${productId}`);
  };

  const filteredProducts =
    search.length > 0 || city.length > 0
      ? products.filter(
          (product) =>
            product.name.toLowerCase().includes(search.toLowerCase()) &&
            product.city.toLowerCase().includes(city.toLowerCase())
        )
      : products;

  return (
    <Container>
      {filteredProducts.map((product) => (
        <Product key={product._id}>
          <button onClick={() => handleFavorite(product._id)}>❤️</button>
          <img src={product.images[0]} alt={product.name} />
          <strong>{product.name}</strong>
          <span>{`R$ ${product.price}`}</span>
          <a href={`https://api.whatsapp.com/send?phone=5511999999999&text=Olá, tenho interesse no produto ${product.name}`}>
            Entrar em contato
          </a>
        </Product>
      ))}
    </Container>
  );
};

export default ProductList;
