import React from 'react'
import Wrapper from '../assets/wrappers/DashboardFormPage'
import { Form, useNavigation, useOutletContext,redirect } from 'react-router-dom'
import FormRow from '../components/formRow'
import {JOB_STATUS, JOB_TYPE} from '../../../utils/constants'
import FormRowSelect from '../components/FormRowSelect'
import customFetch from '../utils/customFetch'

export const actionFunction = async ({request}) => {

  const formData = await request.formData();
  const dataInObjectForm = Object.fromEntries(formData);

  try{
    await customFetch.post('/jobs/', dataInObjectForm);
    return null;
  }catch (error){
    console.log('Error is '+ error);
    console.error(error);
    return redirect('/dashboard');
  }
}


const AddJob = () => {

  const {user} = useOutletContext();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';
  return (
    <Wrapper>

      <Form method='post' className='form'>
        <h3 className='form-title'> Add  Job</h3>

        <div className='form-center'>

          <FormRow type='text' name='position' labelText='Position' />
          <FormRow type='text' name='company'labelText='Company' />
          <FormRow type='text' name='jobLocation' labelText='Job location' defaultValue= {user.location}/>
          <FormRowSelect 
            labelText='Job Status' 
            name='jobStatus' 
            defaultValue={JOB_STATUS.INTERVIEW}
            entries={Object.values(JOB_STATUS)}
           />
        <FormRowSelect 
            labelText='Job type' 
            name='jobType' 
            defaultValue={JOB_TYPE.FULL_TIME}
            entries={Object.values(JOB_TYPE)}
           />


        </div>

        <button type='submit' className='btn btn-block form-btn'disabled={isSubmitting}> {isSubmitting? 'submitting' : 'submit' }</button>

         

      </Form>
    </Wrapper>
  )
}

export default AddJob