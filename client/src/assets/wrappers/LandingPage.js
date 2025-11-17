import styled from 'styled-components';

const Wrapper = styled.section`
  nav{
    width: var(--fluid-width);
    max-width: var(--max-width);
    margin: 0 auto;
    height: var(--nav-height);
    display:flex;
    align-items:center;
  }
  .page{
    min-height: calc(100vh - var(--nav-height));
    display: grid;
    align-items: center;
    margin-top: -3rem;
  }

  h1{
    font-weight: 700;
    span{
      color: var(--primary-600)
    }
    margin-bottom: 1.5rem;
  }
  p{
    line-height: 2;
    color: black;
    margin-bottom: 1.5rem;
    max-width: 35em;
  }
  .register-link{
    margin-right:1rem;
  }
  .btn {
    padding: 0.70rem 1rem;
    margin-right: 1rem;
  } 

  // applied if min width is 700px otherwise not applied.
@media (min-width:700px) {
  .page{
    grid-template-columns: 1fr 300px;
    column-gap: 2rem;
  }
}
`;
export default Wrapper;
