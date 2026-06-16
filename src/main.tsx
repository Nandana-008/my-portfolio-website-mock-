import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import Testimonial from './pages/Testimonial';
import Contact from './pages/Contact';
import Experience from './pages/Experience';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />
  },
  {
    path: "/portfolio",
    element: <Portfolio />
  },
  {
    path: "/testimonial",
    element: <Testimonial />
  },
  {
    path: "/contact",
    element: <Contact />
  },
  {
    path: "/experience",
    element: <Experience />
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
