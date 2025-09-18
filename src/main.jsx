import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {RouterProvider,createBrowserRouter} from 'react-router-dom'
import Layout from './layout'
import Home from './components/home/home'
import StockMarket from './components/home/stockmarket'
import Technology from './components/home/technology'
import Politics from './components/home/politics'
import Automobile from './components/home/automobile'
import Health from './components/home/health'
import FirstPage from './components/pages/firstpage'

const router=createBrowserRouter([ 
  {
    path: '/',
    element: <Layout />,
   children: [
      { path: "/", element: <Home /> },
     { path: "/stockmarket", element: <StockMarket /> },
     { path: "/technology", element: <Technology /> },
     { path: "/politics", element: <Politics /> },
     { path: "/automobile", element: <Automobile /> },
     { path: "/health", element: <Health /> },

    ]
  },
  { 
    path: "/firstpage", element: <FirstPage /> 
  },
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
