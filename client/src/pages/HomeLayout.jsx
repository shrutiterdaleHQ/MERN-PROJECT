import React from 'react'
import { Outlet } from 'react-router-dom'

const HomeLayout = () => {
  return (
    <div>
      {/* To add child routes  */}
      <Outlet></Outlet> 
    </div>
    
  )
}

export default HomeLayout