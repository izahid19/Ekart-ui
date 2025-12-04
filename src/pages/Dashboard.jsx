import Sidebar from '@/components/Sidebar'
import MobileDashboardSidebar from '@/components/MobileDashboardSidebar'
import React from 'react'
import { Outlet } from 'react-router-dom'

const Dashboard = () => {
  return (
    <div className='flex min-h-screen gradient-mesh pt-20'>
      <Sidebar />
      <div className='flex-1 w-full flex flex-col'>
        <MobileDashboardSidebar />
        <div className='flex-1 p-6 lg:p-8'>
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default Dashboard