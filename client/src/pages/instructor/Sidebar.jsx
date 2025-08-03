import { ChartNoAxesColumn, SquareLibrary } from 'lucide-react';
import React from 'react';
import { Link, Outlet } from 'react-router-dom';

const InstructorSidebar = () => {
  return (
    <div className='flex'>
      <div className='hidden lg:block w-[250px] sm:w-[300px] space-y-8 bg-blue-50 border-r border-blue-200 p-5 sticky top-0 h-screen shadow-md'>
        <div className='space-y-4 mt-20'>
          <Link
            to="/instructor/dashboard"
            className="flex items-center gap-3 text-blue-900 hover:text-white hover:bg-blue-600 px-4 py-2 rounded-lg transition duration-200"
          >
            <ChartNoAxesColumn size={22} />
            <h1 className="text-lg font-medium">Dashboard</h1>
          </Link>
          <Link
            to="/instructor/courses"
            className="flex items-center gap-3 text-blue-900 hover:text-white hover:bg-blue-600 px-4 py-2 rounded-lg transition duration-200"
          >
            <SquareLibrary size={22} />
            <h1 className="text-lg font-medium">My Courses</h1>
          </Link>
        </div>
      </div>

      <div className='flex-1 md:p-24 p-4 bg-white'>
        <Outlet />
      </div>
    </div>
  );
};

export default InstructorSidebar;
