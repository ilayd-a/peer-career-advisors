import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App'
import Home from './pages/Home'
import Ontology from './pages/Ontology'
import Network from './pages/Network'
import Resumes from './pages/Resumes'
import Mentors from './pages/Mentors'
import Pricing from './pages/Pricing'
import FAQ from './pages/FAQ'
import Join from './pages/Join'

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/ontology', element: <Ontology /> },
      { path: '/network', element: <Network /> },
      { path: '/resumes', element: <Resumes /> },
      { path: '/mentors', element: <Mentors /> },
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
