import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import Home from './components/Home.jsx'
import Pomo from './components/Pomo.jsx'
import Stats from './components/Stats.jsx'
import Tasks from './components/Tasks.jsx'

const router = createBrowserRouter([{
  path: "/",
  element: <App />,
  children: [
    {
      index: true,
      element: <Home />
    },
    {
      path: "tasks",
      element: <Tasks />
    },
    {
      path: "pomo",
      element: <Pomo />
    },
    {
      path: "stats",
      element: <Stats />
    }
  ]
}])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
