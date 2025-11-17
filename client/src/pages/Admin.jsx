import React from 'react'
import Wrapper from '../assets/wrappers/DashboardFormPage'
import { Form, useNavigation, useOutletContext,redirect, useLoaderData } from 'react-router-dom'
import FormRow from '../components/formRow'
import {JOB_STATUS, JOB_TYPE} from '../../../utils/constants'
import FormRowSelect from '../components/FormRowSelect'
import customFetch from '../utils/customFetch'
import StatItem from '../components/StatItem'
import { FaCalendarCheck, FaSuitcaseRolling } from 'react-icons/fa6'

export const loadDataa = async () => {
  try{
      const response = await customFetch.get('/users/admin/application-stats');
      return response.data;
  } catch (error){
      console.log('You are not authorised to access this data');
      return redirect('/dashboard');
  }
}

const Admin = () => {
  const {users,jobs } = useLoaderData();
  return (
    <Wrapper>
      <StatItem 
        title='current users'
        count= {users} 
        color="#e9b949" 
        bcg="#fcef7" 
        icon={<FaSuitcaseRolling/>}
       />
        <StatItem 
          title='Total Jobs'
          count= {jobs} 
          color="#647acb" 
          bcg="#eoe8f9" 
          icon={<FaCalendarCheck/>}
       />
    <h1>Admin Page</h1>
    </Wrapper>
  )
}

export default Admin