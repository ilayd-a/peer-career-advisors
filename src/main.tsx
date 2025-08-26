import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App'
import Home from './pages/Home'
import Advisors from './pages/Advisors'
import Pricing from './pages/Pricing'
import FAQ from './pages/FAQ'
import Join from './pages/Join'

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/advisors', element: <Advisors /> },
      { path: '/pricing', element: <Pricing /> },
      { path: '/faq', element: <FAQ /> },
      { path: '/join', element: <Join /> },
    ],
  },
])

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
