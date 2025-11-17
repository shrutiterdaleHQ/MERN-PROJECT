import React from 'react'
import { Form, Link ,redirect, useNavigation} from 'react-router-dom'
import Wrapper from '../assets/wrappers/RegisterAndLoginPage'
import Logo from '../components/logo'
import FormRow from '../components/formRow'
import customFetch from '../utils/customFetch'
import { toast } from 'react-toastify'

export  const actionFunction = async ({request}) => {
  const formData = await request.formData();
  const dataInObjectForm = Object.fromEntries(formData); 

  try{
    await customFetch.post('/auth/register', dataInObjectForm);
    //toast.success("Registration Successful");
    console.log('Successfully registered');
    return redirect('/dashboard');
  }catch(error){
    //toast.error(error?.response?.data?.message);
    console.log('Error is in registration'+ error);
    console.error(error);
    return error;
  }


}
const Register = () => {
  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';
  return (

    <Wrapper>
       <Form  method='post' className='form'>
      <Logo/>
          <h3>Register</h3>
            <FormRow name='name' id='name' type='text'   labelText='Name'></FormRow>
            <FormRow name='lastName' id='lastName' type='text'   labelText='Last Name'></FormRow>
            <FormRow name='location' id='location' type='text'  labelText='Location'></FormRow>
            <FormRow name='email' id='email' type='email'  labelText='Email Id'></FormRow>
            <FormRow name='password' id='password' type='password' labelText='Password'></FormRow>

           <button type='submit' className='btn btn-block' disabled={isSubmitting}>{isSubmitting ? 'Submitting...' : 'Submit'}</button>
           <p>
            Already registred?
           <Link to='/login' className='memeber-btn'>Login</Link>
           </p>
       </Form>
    </Wrapper>
  )
}

export default Register