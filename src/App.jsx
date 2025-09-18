import React from 'react'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Home from './components/Home';
import Menu from './components/Menu';
import About from "./components/About";
import Contact from './components/Contact';
import Products from './components/Products';
import Review from './components/Review';
import Blogs from './components/Blogs';
import './App.css'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/menu",
    element: <Menu />,
  },
  {
    path: "/products",
    element: <Products />,
  },
  {
    path: "/review",
    element: <Review />,
  },
  {
    path: "/contact",
    element: <Contact />,
  },
  {
    path: "/blogs",
    element: <Blogs />,
  },
]);

export default function App() {
  return (
    <div>
      <RouterProvider router={router} />

    </div>
  )
}
