import React from 'react'
import { Area, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const BarChartComponent = ({chartData}) => {
  return <ResponsiveContainer width='100%' height={300}>
  <BarChart data = {chartData} margin={ {top:50}}>
      <CartesianGrid strokeDasharray= '3 3'/>
      <XAxis dataKey= 'date'/>
      <YAxis allowDecimals= {false}/>
      <Tooltip/>
      <Bar dataKey={'count'}  fill='#bef7fd' barSize={75}/>
  </BarChart>
</ResponsiveContainer>
}

export default BarChartComponent