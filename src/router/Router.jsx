import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import Home from '../pages/Home';
import About from '../pages/About';
import Gallery from '../pages/Gallery';
import GetQuote from '../pages/GetQuote';
import Testimonials from '../pages/Testimonials';
import Birthday from '../pages/ServicePage/Birthday';
import Anniversary from '../pages/ServicePage/Anniversarys';
import Baby from '../pages/ServicePage/Baby';
import Haldi from '../pages/ServicePage/Haldi';
import Mehendi from '../pages/ServicePage/Mehendi';

const Router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/about',
        element: <About />
      },
      {
        path: '/gallery',
        element: <Gallery />
      },
      {
        path: '/get-quote',
        element: <GetQuote />
      },
      {
        path: '/testimonials',
        element: <Testimonials />
      },
      {
        path: '/birthday-decoration',
        element: <Birthday />
      },
      {
        path: '/anniversary-decoration',
        element: <Anniversary />
      },
      {
        path: '/baby-shower-decoration',
        element: <Baby />
      },
      {
        path: '/haldi-decoration',
        element: <Haldi />
      },
      {
        path: '/mehendi-decoration',
        element: <Mehendi />
      }
    
    ],
  },
]);

export default Router;
