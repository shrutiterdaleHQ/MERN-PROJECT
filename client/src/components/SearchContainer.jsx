import { Link } from 'react-router-dom';
import { JOB_SORT_BY, JOB_STATUS, JOB_TYPE } from '../../../utils/constants';
import Wrapper from '../assets/wrappers/DashboardFormPage'
import { Form, useSubmit } from 'react-router-dom';
import FormRow from '../components/formRow';
import FormRowSelect from '../components/FormRowSelect'
import SubmitButton from './SubmitButton';
import useAllJobsContext  from '../pages/AllJobs'
const SearchContainer = ({name, label}) => {

    const {searchValues} = useAllJobsContext();

    console.log('Searchvalues are ', searchValues);
    let search = 'a';
    let jobStatus = 'all';
    let jobType = 'all';
    let sort = 'all';


 

    const debounce = (submitForm) => {    
        let timeout;
        return (e) => {
            const form = e.currentTarget.form;

            clearTimeout(timeout);
            timeout = setTimeout( () => {
                submitForm(form);
            }, 2000);
        }
    }

    //    const  {search, jobStatus, jobType, sort} = searchValues;
    
   
    const submit = useSubmit();
  return  <Wrapper>
        <Form className="form">
            <h5> Search form</h5>
            <div className='form-center'>

                <FormRow type='search' name='search' onChange={ debounce ( (form) => {
                    submit(form) })} defaultValue={search || 'a'}/>

                <FormRowSelect
                    labelText = 'job Status'
                    name = 'jobStatus'
                    entries= {['all', ...Object.values(JOB_STATUS)]}
                    onChange= { (e) => {
                        submit(e.currentTarget.form);
                    }}
                    defaultValue = {jobStatus || 'all'}
                />
                 <FormRowSelect
                    labelText = 'job type'
                    name = 'jobType'
                    entries= {['all', ...Object.values(JOB_TYPE)]}
                    onChange={ (e)  => {
                        submit(e.currentTarget.form);
                    }}
                    defaultValue = {jobType || 'full-time'}
                />
                 <FormRowSelect
                    labelText = 'job Status'
                    name = 'newest'
                    entries= {[ ...Object.values(JOB_SORT_BY)]}
                    onChange={ (e)  => {
                        submit(e.currentTarget.form);
                    }}
                    defaultValue = {sort || 'a-z'}
                />
                <Link to='/dashboard/all-jobs' className='btn form-btn delete-btn'> Reset search values </Link>
               
            </div>

        </Form>
 </Wrapper>
}

export default SearchContainer;

//debounce passes functionas parameter which is callback function