import styled from 'styled-components';

export const Container = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  grid-gap: 20px;
  padding: 20px;
`;

export const Product = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  background: #fff;
  border-radius: 5px;
  padding: 20px;
  button {
    position: absolute;
    top: 10px;
    right: 10px;
    background: transparent;
    border: 0;
    font-size: 24px;
  }
  img {
    width: 100%;
    border-radius: 5px;
  }
  strong {
    font-size: 16px;
    margin-top: 10px;
  }
  span {
    font-size: 21px;
    font-weight: bold;
    margin: 5px 0 20px;
  }
  a {
    background: #fc6963;
    color: #fff;
    border: 0;
    border-radius: 5px;
    padding: 10px;
    text-align: center;
    text-decoration: none;
    font-weight: bold;
  }
`;
