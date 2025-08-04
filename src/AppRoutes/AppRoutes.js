import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from '../Pages/HomePage/HomePage'
import AboutPage from '../Pages/AboutPage/AboutPage'

import Header from '../Components/Header'
import ListPage from '../Pages/ListPage/ListPage'
 

const AppRoutes = () => {
  return (
   <BrowserRouter>
   <Header/>
<Routes>
<Route path='/home'element={<HomePage/>}/>
<Route path='/about' element={<AboutPage/>}/>
<Route path='/ListPage' element={<ListPage/>}/>

</Routes>

   </BrowserRouter>
  )
}
export default AppRoutes