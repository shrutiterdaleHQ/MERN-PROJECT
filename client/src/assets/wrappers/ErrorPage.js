import styled from 'styled-components'

const Wrapper = styled.main`
min-height:100vh;
text-align:center;
display:flex;
align-items:center;
justify-content:center;

img{
  width:80%;
  max-width:600px;
  margin-bottom:2rem;
  margin-top:1rem;
}

h2{
  margin-top:0.5rem;
  margin-bottom:0.5rem;
  color:red
}

p{
  line-height: 1.5;
  margin-bottom: 1rem;
  color:var(--text-secondary-color);
}
a{
  color:var(--primary-500);
  text-transform: capitalize
}

`

export default Wrapper;