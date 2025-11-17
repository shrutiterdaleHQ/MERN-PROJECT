import React from "react";

//selected from react-icon website
import { IoStatsChartOutline } from "react-icons/io5";
import { IoMdTrendingUp } from "react-icons/io";
import { IoIosAddCircle } from "react-icons/io";
import { AiFillProfile } from "react-icons/ai";
import { RiAdminFill } from "react-icons/ri";


const links = [
    {text: 'add job', path:'.', icon: <IoIosAddCircle/>},
    {text: 'all jobs', path:'all-jobs', icon: <IoMdTrendingUp/>},
    {text: 'stats', path:'stats', icon: <IoStatsChartOutline/>},
    {text: 'profile', path:'profile', icon: <AiFillProfile/>},
    {text: 'admin', path:'admin', icon: <RiAdminFill/>}

];

export default links; 