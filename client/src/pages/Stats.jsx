import React, { Component } from 'react'
import customFetch from '../utils/customFetch'
import { useLoaderData } from 'react-router-dom'
import StatsContainer from '../components/StatsContainer'
import ChartsContainer from '../components/ChartsContainer'

export const loadData = async () => {
  try {
      const jobStasts = await customFetch.get('/jobs/stats');
      console.log('values inside stasts loaddata are ', {jobStasts});

      return {jobStasts};
  }catch(error) {
    console.log('ERROR in Stats');
    return error;
  }
}

const Stats =  () => {
  const {defaultStatValues , monthlyApplications} =  loadData();
  console.log('values inside stasts are ', defaultStatValues);
    return <>
        <StatsContainer defaultStatValues = {defaultStatValues}/>
        {/* { monthlyApplications?.length > 1 ? <ChartsContainer chartData={monthlyApplications}/> : <h1>Hello</h1>}  */}
        <ChartsContainer chartData={monthlyApplications}></ChartsContainer>
        </>
  
}  
export default Stats