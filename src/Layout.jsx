import { Outlet } from 'react-router-dom'
import Pattern from './Pattern'
import Navbar from './Navbar'

function Layout() {
  return (
    <>
      <Pattern />
      <Navbar />
      <Outlet />
    </>
  )
}

export default Layout

