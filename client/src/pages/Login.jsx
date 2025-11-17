import React from 'react'
import { Form, Link, redirect, useNavigation } from 'react-router-dom';
import Logo from '../components/logo';
import FormRow from '../components/formRow';
import Wrapper from '../assets/wrappers/RegisterAndLoginPage';
import customFetch from '../utils/customFetch';
import { toast } from 'react-toastify';

export const actionFunction = async ({request}) => {
  const formData = await request.formData();
  const dataInObjectForm = Object.fromEntries(formData); 

  try{
    await customFetch.post('/auth/login', dataInObjectForm);
      //toast.success('Login Succesful'); somehow there is some error in toast
      return redirect('/dashboard');
  } catch(error){
    console.error(error);
    console.log('server says:', error?.response?.data);
    //toast.error(error?.response?.data);
    return null;
  }
}

export const Login = () => {
  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';
  return (
    <Wrapper>
    <Form method='post' className='form'>
      <Logo/>
      <h3>Login</h3>
      <FormRow type='email' id='email' name='email' labelText='email' defaultValue='11namo@gmail.com'></FormRow>
      <FormRow type='password' id='password' name='password' labelText='password'></FormRow>
      <button type='submit' className='btn btn-block' disabled={isSubmitting}>{isSubmitting? 'submitting' : 'Login'}</button>
      <button type='button' className='btn btn-block'>Explore the website  </button>
      <p>
        Not a memeber yet?
        <Link to='/register' className='member-btn'>Register yourself</Link>
      </p>
    </Form>
    </Wrapper>
  )
}
export default Login;