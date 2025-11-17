//import React from 'react'
import { Outlet, redirect, useLoaderData, useNavigate } from 'react-router-dom'
import Wrapper from '../assets/wrappers/Dashboard'
import BigSidebar from '../components/BigSidebar'
import SmallSidebar from '../components/SmallSidebar'
import NavBar from './NavBar'
import { useState, React, createContext, useContext } from 'react'
import {checkThemeValue} from '../App'
import customFetch from '../utils/customFetch'
const DashboardContext = createContext();

export const loader = async() => {
try{
  const {data} = await customFetch.get('/user/current-user');
  return data;
}catch(error){
  console.log('error thrown from dashboard');
  console.log(error);
  return redirect('/');
}
}

const DashboardLayout = ({isDarkThemeEnabled}) => {

const {userWithoutPassword} = useLoaderData();
const user = userWithoutPassword;

const navigate = useNavigate();

const [showSidebar, setShowSidebar] = useState(false);
const [isDarkTheme, setTheme] = useState(checkThemeValue);


const toggleSidebar = () => {
  setShowSidebar(!showSidebar);
};
const toggleTheme = () => {
  setTheme(!isDarkTheme);
  //vanila js
  document.body.classList.toggle('dark-theme', isDarkTheme);
  //store value in local storage to maintain the selected theme
  localStorage.setItem('darkTheme',isDarkTheme);
};
const logoutUser = async () => {
 navigate('/');
 await customFetch.get('/auth/logout');
 console.log('Logged out successfully');
};

  return (
    <DashboardContext.Provider value={{user,showSidebar, isDarkTheme,toggleSidebar,toggleTheme,logoutUser}}>
      <Wrapper>
      <main className='dashboard'>
      <BigSidebar/>
      <SmallSidebar/>
     <div>
    <NavBar/>
    <div className='dashboard-page'>
    <Outlet context={{user}}></Outlet>
    </div>
    
    </div>
    </main>
    </Wrapper>
    </DashboardContext.Provider>
    
  )
}
export const useDashboardContext = () => useContext(DashboardContext);
export default DashboardLayout