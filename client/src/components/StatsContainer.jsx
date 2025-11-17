import React from 'react'
import StatItem from './StatItem.jsx'
import Wrapper from '../assets/wrappers/StatsContainer'
import {FaSuitcaseRolling, FaCalendarCheck , FaSuitcase} from 'react-icons/fa'

const StatsContainer = ({defaultStatValues}) => {
  console.log('defaultStatValues are' + defaultStatValues);
  const statistics = [
    {
      title: 'Pending Applications',
      count: defaultStatValues?.pending || 0,
      icon: <FaSuitcaseRolling/>,
      color: '#fbbf24',
      bcg: '#fef3c7'

    },
    {
      title: 'Interview Scheduled',
      count: defaultStatValues?.interview || 0,
      icon: <FaCalendarCheck/>,
      color: '#6366f1',
      bcg: '#fef3c7'

    },
    {
      title: 'Declined',
      count: defaultStatValues?.declined || 0,
      icon: <FaSuitcase/>,
      color: '#ef4444',
      bcg: '#fef3c7'

    },
  ];

  return <Wrapper>
    {statistics.map( (item) => {
      return <StatItem key={item.title} {...item}/>
    })
  }
  </Wrapper>
  
}

export default StatsContainer