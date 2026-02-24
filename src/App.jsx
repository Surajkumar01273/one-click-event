import { useState } from 'react';
import './App.css';
import { Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Marquee from './components/Marquee';
import Chat from './components/Chat';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <>
      <div>
        <ScrollToTop />
        <Navbar />
          <div className='mt-44 lg:mt-44'>
            <Outlet />
          </div>
          <Chat />
        <Footer />
      </div>
    </>
  );
}

export default App;
