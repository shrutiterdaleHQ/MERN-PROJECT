import React from 'react'
import styled from 'styled-components'
import main from '../assets/images/main.svg'
import logo from '../assets/images/logo.svg'
import Wrapper from '../assets/wrappers/LandingPage';
import { Link } from 'react-router-dom';
import Logo from '../components/logo';
const Landing = () => {
  return (
    <Wrapper>
        <nav>
          <Logo/>
        </nav>
      <div className='container page'>
      
      <div className='info'>
      <h1>Job <span>Tracking</span> app</h1>
      <p> This is job tracking application. You can register or explore the application. Click the applicable button.</p>
      <Link to='/register' className='btn' alt='Register register-link'> Register</Link>
      <Link to='/login' className='btn' alt='login'> Login</Link>
      </div>
      <img src={main} alt='main image' className='img main-img'></img>
      </div>
   
    </Wrapper>
   
    
  )
}

export default Landing