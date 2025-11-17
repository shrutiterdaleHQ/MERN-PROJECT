import React from 'react'
import Wrapper from '../assets/wrappers/DashboardFormPage'
import { Form, useNavigation, redirect, useParams, useLoaderData } from 'react-router-dom'
import FormRow from '../components/formRow'
import {JOB_STATUS, JOB_TYPE} from '../../../utils/constants'
import FormRowSelect from '../components/FormRowSelect'
import customFetch from '../utils/customFetch'

export const loader = async ({params}) => {
  try{
    console.log(params);
    const {data} = await customFetch.get(`/jobs/${params.id}`);
    return data;
  }catch(error){
    console.log(error);
    console.error(error);
    return redirect('/dashboard');
  }
}
export const action = async ({request, params}) => {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);
  try{
    await customFetch.patch(`/jobs/${params.id}`, data);
    console.log('data is updated successfully');
    return  redirect('/dashboard');
  }catch(error){
    console.log(error);
    console.error(error);
    return redirect('/dashboard');
  }
  
}

const EditJob = () => {
  const {findJob} = useLoaderData();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting'
  return (
  <Wrapper>
    <Form method='post' className='form'>
      <h4 className='form-title'> Edit job</h4>
      <div className="form-center">
        <FormRow type='text' name='position' labelText= 'Position' defaultValue={findJob.position}></FormRow>
        <FormRow type='text' name='company' labelText='company' defaultValue={findJob.company}></FormRow>
        <FormRow 
          type='text' 
          name='jobLocation' 
          labelText='job Location' 
          defaultValue={findJob.jobLocation}>
        </FormRow>

        <FormRowSelect 
          name='jobStatus' 
          labelText='job Status'
          defaultValue= {findJob.jobStaus}
          entries= {Object.values(JOB_STATUS)}
        />
        <FormRowSelect
          name='jobType' 
          labelText='Job type'
          defaultValue= {findJob.jobType}
          entries= {Object.values(JOB_TYPE)}
        />
        <button
        type='submit'
        className='btn btn-block form-btn'
        disabled= {isSubmitting}
        > {isSubmitting? 'Submitting...' : 'submit'}</button>
      </div>
    </Form>
  </Wrapper>
    
  )
}

export default EditJob