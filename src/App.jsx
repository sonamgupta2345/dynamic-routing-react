import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './pages/Layout'
import NotFound from './pages/Notfound'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Shop from './pages/Shop'
import Dynamicpage from './pages/Dynamicpage'
export default function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,

      
      children: [
        {
        path: "/",
        element: <Home/>
        },
         {
        path: "/about",
        element: <About />
        },
         {
        path: "/shop/:slug?",
        element: <Shop />
        },
         {
        path: "/contact",
        element: <Contact />
        },
          {
        path: "/dynamicpage/:id",
        element: <Dynamicpage/>
        },
         {
        path: "*",
        element: <NotFound />
        },
      ]
    }
  ])
  return (
    <div>
      <RouterProvider router={router} />

    </div>
  )
}
