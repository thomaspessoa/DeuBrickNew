import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { Form, Container } from './styles';
import api from '../../services/api';

const ProductForm = () => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [city, setCity] = useState('');
  const [images, setImages] = useState([]);
  const [error, setError] = useState('');
  const history = useHistory();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('name', name);
    data.append('price', price);
    data.append('description', description);
    data.append('city', city);
    images.forEach((image) => {
      data.append('images', image);
    });

    try {
      await api.post('/products', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      history.push('/app');
    } catch (err) {
      setError('Ocorreu um erro ao cadastrar o produto.');
    }
  };

  return (
    <Container>
      <Form onSubmit={handleSubmit}>
        {error && <p>{error}</p>}
        <input
          type="text"
          placeholder="Nome do produto"
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Preço"
          onChange={(e) => setPrice(e.target.value)}
        />
        <textarea
          placeholder="Descrição"
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="text"
          placeholder="Cidade"
          onChange={(e) => setCity(e.target.value)}
        />
        <input type="file" multiple onChange={(e) => setImages(e.target.files)} />
        <button type="submit">Cadastrar produto</button>
      </Form>
    </Container>
  );
};

export default ProductForm;
