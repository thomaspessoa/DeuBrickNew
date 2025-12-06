import React, { useState } from 'react';
import ProductList from '../../components/ProductList';
import { Container, SearchForm } from './styles';

const Home = () => {
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('');

  return (
    <Container>
      <SearchForm>
        <input
          type="text"
          placeholder="Buscar produtos..."
          onChange={(e) => setSearch(e.target.value)}
          value={search}
        />
        <input
          type="text"
          placeholder="Cidade..."
          onChange={(e) => setCity(e.target.value)}
          value={city}
        />
      </SearchForm>
      <ProductList search={search} city={city} />
    </Container>
  );
};

export default Home;
