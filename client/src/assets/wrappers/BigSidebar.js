import styled from 'styled-components';

const Wrapper = styled.aside`
 display:none;
 @media (min-width: 992px){
  display: block;
  box-shadow: 1px 0px 0px 0px rgba(0, 0,0, 0.1);
  
  .sidebar-container{
    background: var(--background-secondary-color);
    min-height: 100vh;
    height: 100%;
    width: 250px;
    margin-left: -250px;
    transition: margin-left 0.3s ease-in-out;
  }

  .content{
    position: sticky;
    top:0;
  }

  .show-sidebar {
    margin-left:0 ;
  }

  header{
    height: 6rem;
    content: center;
    display:flex;
    align-items: center;
    padding: 3rem;
  }

  .nav-links{
    padding-top: 2rem;
    display:flex;
    flex-direction: column;
  }

  .nav-link {
    display:flex;
    align-items: center;
    color: var(--text-secondary-color);
    padding: 1rem 0;
    padding-left: 2.5rem;
    text-transform: capitalize;
    font-size:1.2rem;
    transition: padding-left 0.3s ease-in-out
  }

  .nav-link:hover {
    padding-left: 3rem;
    color: var(--primary-500);
    transition: var(--transition)
  }

  .icon{
    font-size: 2rem;
    margin-right: 1rem;
    margin-left: 1.7rem;
    display: grid;
    place-items: center;
  }
.pending{
  background: var(--background-color)
}
  .active{
    color: var(--text-secondary-color);
  }


 }
`;
export default Wrapper;
