import React from 'react'
import { HiMenu } from "react-icons/hi";
import Wrapper from '../assets/wrappers/Navbar';
import Logo from '../components/logo'
import { useDashboardContext } from './DashboardLayout';
import Logout from '../components/Logout';
import ThemeToggle from '../components/ThemeToggle';
const NavBar = () => {
  const {toggleSidebar} = useDashboardContext();
  return (
    <Wrapper>
      <div className='nav-center'>
            <button type='button' className='toggle-btn' onClick={toggleSidebar}> <HiMenu/></button>
          <div>
            <Logo/>
            <h4 className='logo-text'>Dashboard</h4>
          </div>
          <div className='btn-container'>
            <ThemeToggle/>
            <Logout/>
            </div>
      </div>
      
    </Wrapper>
   
  )
}

export default NavBar