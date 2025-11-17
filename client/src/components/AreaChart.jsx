import React from 'react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const AreaChartComponent = ({chartData}) => {
  return (
   <ResponsiveContainer width='100%' height={300}>
        <AreaChart data = {chartData} margin={ {top:30}}>
            <CartesianGrid strokeDasharray= '3 3'/>
            <XAxis dataKey= 'date'/>
            <YAxis allowDecimals= {false}/>
            <Tooltip/>
            <Area type={'monotone'} dataKey={'count'} stroke='#2bb1bc' fill='#bef7fd'/>
        </AreaChart>
   </ResponsiveContainer>
  )
}

export default AreaChartComponent