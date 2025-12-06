import React, { useState } from 'react';
import ProductList from '../../components/ProductList';
import ProductForm from '../../components/ProductForm';
import { Container, SearchForm, Button } from './styles';

const Home = () => {
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('');
  const [showForm, setShowForm] = useState(false);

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
      <Button onClick={() => setShowForm(!showForm)}>
        {showForm ? 'Fechar' : 'Anunciar produto'}
      </Button>
      {showForm && <ProductForm />}
      <ProductList search={search} city={city} />
    </Container>
  );
};

export default Home;
