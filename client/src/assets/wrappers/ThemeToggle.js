import styled from 'styled-components';

const Wrapper = styled.button`
  background:transparent;
  background: #38bec9;
  border-radius: var(--border-radius);
  width: 2rem;
  height: 2rem;;
  display: grid;
  place-items: center;
  cursor:pointer;
  border-radius: 20%;
  transition: 0.3s 'ease-in-out all'
  padding: 20%;

  .toggle-icon {
    font-size: 1.15rem;
    color: var(--text-color)
  }
  
`;
export default Wrapper;
