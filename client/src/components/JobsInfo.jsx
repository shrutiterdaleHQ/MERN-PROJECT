import React from "react";
import Job from "./Job";
import { useAllJobsContext } from "../pages/AllJobs";
import Wrapper from '../assets/wrappers/Jobsinfo'

const JobsInfo = ({icon, text}) => {
return (
    <Wrapper>
        <span className="job-icon"> {icon}</span>
        <span className="job-text"> {text}</span>
    </Wrapper>
)
}

export default JobsInfo