import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import {createBrowserRouter, RouterProvider} from 'react-router-dom' 
import Layout from './components/Layout/Layout'
import Home from './components/Home/Home'
import Portfolio from './components/portfolio/Portfolio'
import Contact from './components/Contact/Contact'
import About from './components/About/About'
import './App.css'

  let x = createBrowserRouter([{
    path:"",element:<Layout/>,children : [
      {index:true,element:<Home/>},
      {path:"about",element:<About/>},
      {path:"contact",element:<Contact/>},
      {path:"portfolio",element:<Portfolio/>}
    ]
  }])

function App() {
  // const [count, setCount] = useState(0)



  return (
    <>
    <RouterProvider router={x}></RouterProvider>
    </>
  )
}

export default App
