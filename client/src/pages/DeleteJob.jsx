import React from 'react'
import { redirect } from 'react-router-dom'
import customFetch from '../utils/customFetch';

export const action = async ({params}) => {
  try {
        await customFetch.delete(`/jobs/${params.id}`);
        console.log('Job deleted successfully');
  } catch(error) {
    console.error(error);
  }
  return redirect('/dashBoard/all-jobs');
};


  const DeleteJob = () => {
    return (
      <p> Job being deleted</p>
    )
  };

  export default DeleteJob;
