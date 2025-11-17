import React from "react";
import Job from "./Job";
import { useAllJobsContext } from "../pages/AllJobs";
import Wrapper from '../assets/wrappers/JobsContainer'
import JobPagesContainer from "./JobPagesContainer";

const JobsContainer = () => {
    const {data} = useAllJobsContext();
    const {jobs, totalJobCount, numOfPages} = data;

    console.log('number of pages is ',numOfPages);
    
    if(jobs.length === 0 ){
        return <Wrapper><h2>'No Jobs found'</h2></Wrapper>;
    }
    return (
        <Wrapper>
            <h4> {totalJobCount} Job{totalJobCount >1 && 's' }  Found</h4>
            <div className="jobs">
                    {jobs.map ((job) => {
                        return <Job key= {job._id} {...job}></Job>
                    })}
            </div>

            {numOfPages>1 && <JobPagesContainer/> }
                       

        </Wrapper>
    )
}

export default JobsContainer