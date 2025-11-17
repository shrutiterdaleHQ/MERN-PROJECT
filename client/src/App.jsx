import {RouterProvider, createBrowserRouter} from 'react-router-dom'
import React from 'react'
import { toast } from 'react-toastify'
import { HomeLayout,DashboardLayout, Login, ErrorLocal, Landing, AddJob,AllJobs,Admin,DeleteJob,EditJob,Stats,Profile } from './pages';
import Register from './pages/Register';
import { actionFunction as  registerAction } from './pages/Register';
import { actionFunction  as loginAction} from './pages/Login' ;
import {actionFunction as addJobAction} from './pages/AddJob'
import {loader as dashboardLoader} from './pages/DashboardLayout'
import {loader as jobLoader} from './pages/AllJobs'
import {loader as editJobLoader} from './pages/EditJob'
import {action as editJobAction} from './pages/EditJob'
import {action as deleteJobAction} from './pages/DeleteJob'
import {loadDataa as adminLoader} from './pages/Admin'
import  { loadData as statsLoader } from './pages/Stats';
import profileAction from './pages/Profile'

export const  checkThemeValue = ()=>{
  const isDarkTheme= localStorage.getItem('darkTheme') === 'true';
  document.body.classList.toggle('dark-theme', isDarkTheme);
  return isDarkTheme;
}

checkThemeValue();

export const router = createBrowserRouter ([
  {
    path:'/',
    element: <HomeLayout></HomeLayout>,
    errorElement: <ErrorLocal></ErrorLocal>,
    children: [
      {
        index: true,
        element: <Landing></Landing>
      },
      {
        path:'dashBoard',
        element: <DashboardLayout></DashboardLayout>,
        loader: dashboardLoader,
        children:[{
          index: true,
          element: <AddJob></AddJob>,
          action: addJobAction
        }, 
        {
          path:'addjob',
          element:<AddJob></AddJob>
        },
        {
          path: 'admin',
          element:<Admin></Admin>,
          loader: adminLoader
        },
        {
          path:'profile',
          element:<Profile></Profile>,
          loader: profileAction
        },
        {
          path:'all-jobs',
          element: <AllJobs></AllJobs>,
          loader: jobLoader
        },
        {
          path:'edit-job/:id',
          element:<EditJob></EditJob>,
          loader: editJobLoader,
          action: editJobAction
        },
        {
          path:'delete-job/:id',
          element: <DeleteJob/>,
          action: deleteJobAction
        },
        {
          path:'stats',
          element: <Stats/>,
          action: statsLoader
        }
          
        ],
      },
      {
        path:'login',
        element: <Login/>,
        action: loginAction
      },
      {
        path: 'register',
        element: <Register/>,
        action:  registerAction,
      },
    ]
  },
  
  {
    path: 'error',
    element: <ErrorLocal></ErrorLocal>
  }
]);

function App() {
  return <RouterProvider router={router}></RouterProvider>
}

export default App