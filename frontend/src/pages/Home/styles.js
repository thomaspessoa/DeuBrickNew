import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
`;

export const SearchForm = styled.form`
  padding: 20px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-gap: 10px;
  input {
    width: 100%;
    height: 46px;
    padding: 0 20px;
    border: 1px solid #ddd;
    border-radius: 5px;
    font-size: 15px;
  }
`;

export const Button = styled.button`
  color: #fff;
  font-size: 16px;
  background: #fc6963;
  height: 56px;
  border: 0;
  border-radius: 5px;
  margin: 0 20px;
`;
