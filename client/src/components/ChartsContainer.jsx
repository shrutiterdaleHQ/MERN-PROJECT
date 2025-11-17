import React, { useState } from 'react'
import Wrapper from '../assets/wrappers/ChartsContainer';
import BarChart from './BarChart';
import AreaChart from './AreaChart';

const ChartsContainer  = ({chartData}) => {

    const [barChart, setBarChart] = useState(true);
    return <Wrapper>
        <h3> Monthly Application Details</h3>
        <button type='buttoon' onClick={() => setBarChart(!barChart)}>
             {barChart ? 'Area chart' : 'Bar Chart'}
        </button>
        {barChart ? <BarChart data= {chartData}/> : <AreaChart data={chartData}/>}
    </Wrapper>
  
}

export default ChartsContainer