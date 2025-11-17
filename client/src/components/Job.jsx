import { FaLocationArrow, FaBriefcase, FaCalendarAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Wrapper from '../assets/wrappers/Job';
import { Form } from 'react-router-dom';
import day from 'dayjs';
import advancedFormat from 'dayjs/plugin/advancedFormat';
import JobsInfo from './JobsInfo';
day.extend(advancedFormat);

const Job = ({_id, position, company, jobLocation, jobType, createdAt, jobStatus }) => {
    const arrangeCreatedAt = day(createdAt).format('MMM Do, YYYY')
    return (
        <Wrapper>
            <header>
                <div className='main-icon'> {company.charAt(0)}</div>
                <div className='info'>
                    <h4>{position}</h4>
                    <h4>{company}</h4>
                </div>
            </header>
            <div className='content'>
                <div className='content-center'>
                    <JobsInfo icon={<FaLocationArrow/>} text={jobLocation}/> 
                    <JobsInfo icon={<FaCalendarAlt/>} text={arrangeCreatedAt }/> 
                    <JobsInfo icon={<FaBriefcase/>} text={jobType}/> 
                    <div className={`status ${jobStatus}`}>{jobStatus}</div>
                </div>
            </div>
            <footer className='actions'>
                <Link to={`/dashBoard/edit-job/${_id}`} className='btn edit-btn'> 
                    Edit 
                </Link>
                <Form method='post' action={`../delete-job/${_id}`}>
                    <button type='submit' className='btn delete-btn'>
                        Delete 
                    </button>
                </Form>
            </footer>
        </Wrapper>
    )
}

export default Job;