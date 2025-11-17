import React, { useState } from 'react'
import { useDashboardContext } from '../pages/DashboardLayout';
import Wrapper from '../assets/wrappers/Logout'
import { RiLogoutBoxRLine } from "react-icons/ri";
import { CgProfile } from "react-icons/cg";
import { FaCaretDown } from "react-icons/fa6";

function Logout() {
    const [showLogout, setShowLogout] = useState(false);
    const {user, logoutUser} = useDashboardContext();
  return (
    <Wrapper>
        <button type='button' className='btn logout-btn'
        onClick={() => setShowLogout(!showLogout) }>
            <CgProfile/> 
            {user?.name}  
            <FaCaretDown/>
        </button>
        <div className={showLogout? 'dropdown show-dropdown': 'dropdown'}>
            <button 
                type='button' 
                className='dropdown-btn'
                onClick={logoutUser}>
                    logout
                    <RiLogoutBoxRLine/>
            </button>
        </div>
    </Wrapper>
  )
}

export default Logout