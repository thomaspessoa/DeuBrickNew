import React, { useState } from 'react';
import { Link, useHistory } from 'react-router-dom';
import { Form, Container } from './styles';
import api from '../../services/api';

const SignUp = () => {
  const [name, setName] = useState('');
  const [cpf, setCpf] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const history = useHistory();

  const handleSignUp = async (e) => {
    e.preventDefault();
    if (!name || !email || !password || !cpf) {
      setError('Preencha todos os dados para se cadastrar');
    } else {
      try {
        await api.post('/auth/register', { name, email, cpf, password });
        history.push('/');
      } catch (err) {
        console.log(err);
        setError('Ocorreu um erro ao registrar sua conta.');
      }
    }
  };

  return (
    <Container>
      <Form onSubmit={handleSignUp}>
        {error && <p>{error}</p>}
        <input
          type="text"
          placeholder="Nome completo"
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="CPF"
          onChange={(e) => setCpf(e.target.value)}
        />
        <input
          type="email"
          placeholder="Endereço de e-mail"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Senha"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Cadastrar grátis</button>
        <hr />
        <Link to="/">Fazer login</Link>
      </Form>
    </Container>
  );
};

export default SignUp;
