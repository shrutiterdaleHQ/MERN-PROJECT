import React, { createContext, useContext } from 'react'
import JobsContainer from '../components/JobsContainer';
import { useLoaderData } from 'react-router-dom';
import customFetch from '../utils/customFetch'
import SearchContainer from '../components/SearchContainer';


export const loader = async ({request}) => {
  // console.log('request url is ',request.url);
  const params = Object.fromEntries([ ...new URL(request.url).searchParams.entries()]);

  // console.log('Values here are '+ Object.fromEntries([ ...new URL(request.url)]));
  // console.log('Params here are ', params);
  try {
      const {data} = await customFetch.get('/jobs', {params});
      const retunObject = {
        data,
        searchValues: {...params}
      }
      return retunObject;
  }catch (error) {
          console.log(error);
          console.error(error);
          return  error;
          }
}

const AllJobsContext = createContext();
const AllJobs = () => {
  const {data, searchValues } = useLoaderData();
  console.log('data is useLoader data' , JSON.stringify(data));

  return (
    <AllJobsContext.Provider value = {{data, searchValues }}>
      <SearchContainer></SearchContainer>
      <JobsContainer></JobsContainer>
    </AllJobsContext.Provider>
    
  )
}

export const useAllJobsContext = () => useContext(AllJobsContext);

export default AllJobs