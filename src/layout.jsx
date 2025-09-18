import Navbar from './components/header/navbar'
import Footer from './components/footer/footer'
import Signup from './components/footer/signup'
import { Outlet } from 'react-router-dom'
import MustRead from './components/home/must-read'

function Layout() {
  return (
    <>
    <Navbar />
    <Outlet />
    <MustRead/>
    <Signup />
    <Footer />
  
    
    </>
  )
}

export default Layout