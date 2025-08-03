import Navbar from '@/components/Navbar'
import { Outlet } from 'react-router-dom'
import React from 'react'
import Footer from '@/components/Footer'
import ScrollToTop from '@/components/ScrollToTop'


const MainLayout = () => {
    return (
      <div>
         <ScrollToTop />
        <Navbar/>
        <div>
          <Outlet/>
  
        </div>
  <Footer/>
      </div>
    )
  }
  
  export default MainLayout;
  

