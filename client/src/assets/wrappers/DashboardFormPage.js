import styled from 'styled-components';

const Wrapper = styled.section`
  border-radius: var(--border-radius);
  width: 100%;
  background: var(--background-secondary-color);
  padding: 3rem;

  .form-title{
    margin-bottom: 2rem;
  }

  .form{
    margin:0;
    border-radius: 0;
    box-shadow: none;
    padding: 1rem;
    max-width: 100%;
    width:100%;
  }

  .form-row{
    margin-bottom: 0;
  }

  .form-center {
    display: grid;
    row-gap: 1rem;
  }

  .form-btn {
    margin-top: 1rem;
    place-items: center;
    width: 50%;
  }

  @media (min-width:992px){
    .form-center {
      grid-template-columns: 1fr 1fr;
      align-items:center;
      column-gap: 1rem;
    }
  }

`;

export default Wrapper;
