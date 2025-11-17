import React, { useState } from 'react'
import { MdLightMode } from "react-icons/md";
import { MdDarkMode } from "react-icons/md";
import { useDashboardContext } from '../pages/DashboardLayout';
import Wrapper from'../assets/wrappers/ThemeToggle'

const ThemeToggle = ()=> {
    const {isDarkTheme, toggleTheme} = useDashboardContext();
    return (
        <Wrapper onClick={toggleTheme}>
        {isDarkTheme ? <MdDarkMode className='toggle-icon'/> : <MdLightMode/> }
    </Wrapper>
  )
}

export default ThemeToggle;