import { useState } from 'react';
import './index.css'
import './App.css';
import Navbar from './Components/NavbarComponent/Navbar';
import { Routes, Route } from 'react-router-dom';
import Home from './Pages/Home/Home';
import Listing from './Pages/Listings/Listing';
import Bookings from './Pages/Booking/Bookings';
import { ToastContainer } from 'react-toastify';
import { toggleTheme } from './Feature/themeSlice';
import { useSelector, useDispatch } from 'react-redux';

function App() {
  const theme = useSelector((state) => state.Theme.theme);
  const themeButton = useSelector((state) => state.Theme.themeButton)
  const dispatch = useDispatch();

  return (
    <div className="body" style={{ background: theme === 'light' ? '#fff' : '#000', color: theme === 'light' ? '#000' : '#fff' }}>

      <button className="themeButton" onClick={() => dispatch(toggleTheme())}>{themeButton}</button>
      <div className='container' >

        <ToastContainer />
        <Navbar />

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/listings' element={<Listing />} />
          <Route path='/bookings' element={<Bookings />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
