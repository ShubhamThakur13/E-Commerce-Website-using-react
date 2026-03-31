import React from 'react'
import { Routes, Route } from "react-router-dom";
import Home from '../Screens/Home'
import About from '../Screens/About'
import Contact from '../Screens/Contact'
import Card from '../Screens/Card';
import ProductDetails from '../Screens/ProductDetails';

const MyapplicationRouter = () => {
  return (
    <div>
        <Routes>
            <Route path={'/'} element={<Home/>}/>
            <Route path={'/About'} element={<About/>}/>
            <Route path={'/Contact'} element={<Contact/>}/>
            <Route path={'/card'} element={<Card/>}/>
            <Route path={'/Product/:id'} element={<ProductDetails/>} />
        </Routes>
    </div>
  )
}

export default MyapplicationRouter
