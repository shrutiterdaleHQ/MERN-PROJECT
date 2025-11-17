import React from 'react' 
import {HiChevronDoubleLeft, HiChevronDoubleRight} from 'react-icons/hi'
import { useLocation,Link, useNavigate } from 'react-router-dom'
import { useAllJobsContext } from '../pages/AllJobs'
import Wrapper from '../assets/wrappers/PageBtnContainer'

export const JobPagesContainer = () => {
    const {data: {numOfPages, currentPage}} = useAllJobsContext();
    const pages = Array.from({length: numOfPages}, (_, index)=> {
            return index+1;
    });

    const { search, pathname } = useLocation();
    const navigate = useNavigate();

    const handlePagechange = (pageNumber) => {
        console.log('Number of pages and current pages are '+ numOfPages + '   ' + currentPage);

        const searchParams = new URLSearchParams(search);
        searchParams.set('currentPage',pageNumber);
        navigate(`${pathname}?${searchParams.toString()}`)
    }
  return  <Wrapper>
        <button 
            className='btn prev-btn'
            onClick={() => {
                let prevPage = currentPage -1 ;
                if(prevPage < 1 ) prevPage = numOfPages;
                handlePagechange(prevPage);
            }}
        >
            <HiChevronDoubleLeft/>
            Prev
        </button>
        <div className='btn-container'>
            {pages.map((pageNumber) => {
                return <button 
                className={`btn page-btn ${pageNumber === currentPage && 'active'}`} 
                key={pageNumber}
                >
                        {pageNumber}
                </button>
            })}
        </div>
        <button 
            className='btn next-btn'
            onClick={() => {
                let nextPage = currentPage + 1 ;
                if(nextPage > numOfPages) nextPage = 1;

                handlePagechange(nextPage);
                console.log('clickedddddd');

            }}
        >
            <HiChevronDoubleRight/>
            Next
        </button>
    </Wrapper>
}

export default JobPagesContainer
