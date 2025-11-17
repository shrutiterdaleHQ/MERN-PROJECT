import React from 'react'
import Wrapper from '../assets/wrappers/SmallSidebar'
import { useDashboardContext } from '../pages/DashboardLayout'
import Logo from './logo';
import NavLinks from './NavLinks';
import { IoClose } from "react-icons/io5";
const SmallSidebar = () => {
  const {showSidebar, toggleSidebar } = useDashboardContext();

  return (
    <Wrapper>
      <div className={showSidebar? 'sidebar-container  show-sidebar' : 'sidebar-container'}>
        <div className='content'>
          <button type='button' className='close-btn' onClick={toggleSidebar}><IoClose/></button>
          <header> <Logo/></header>
          <NavLinks/>
        </div>
      </div>
      
    </Wrapper>
   
  )
}

export default SmallSidebar