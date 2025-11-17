import React from 'react'
import { Link, useRouteError } from 'react-router-dom'
import img from '../assets/images/not-found.svg'
import Wrapper from '../assets/wrappers/ErrorPage'

const ErrorLocal = () => {
  const error = useRouteError();
  console.log('Error is in error local' ,error);
  if(error.status=== 404){
    return (
      <Wrapper>
      <div>
          <img src={img} alt='your page not found'/>
          <h2>Error - Page not found</h2>
          <p>We can not find the page you are looking for</p>
          <Link to='/dashboard'> Go to Dashboard</Link>
      </div>
      </Wrapper>
    )
  }
  return (
    <Wrapper>
      <div>
        <h1> Something went wrong</h1>
        <Link to='/dashboard'> Go to dashboard</Link>
      </div>
    </Wrapper>
  )
  
}

export default ErrorLocal