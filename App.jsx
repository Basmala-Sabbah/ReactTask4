import React from 'react'
import Navbar from './assets/Component/Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import Footer from './assets/Component/Footer/Footer'
import Header from './assets/Component/Headder/Header'
import Products from './assets/Component/Products/Products'
import Create from './assets/Component/Create/Create'
import ProductsCategory from './assets/Component/ProductsCategory/ProductsCategory'
import ProductDetails from './assets/Component/ProductDetails/ProductDetails'
import Category from './assets/Component/category/Category'

export default function App() {
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Header />}></Route>
        <Route path='/category' element={<Category />}></Route>
        <Route path='/products' element={<Products />}></Route>
        <Route path='/create' element={<Create/>}></Route>
        <Route path='/category/products/:name' element={<ProductsCategory />}></Route>
        <Route path='/products/:name' element={<ProductsCategory/>}></Route>
        <Route path='/product/:id' element={<ProductDetails />}></Route>
        <Route path='/products/product/:id' element={<ProductDetails />}></Route>
        <Route path='/products/:name/product/:id' element={<ProductDetails />}></Route>
        <Route path='/category/products/:name/product/:id' element={<ProductDetails />}></Route>
      </Routes>

     <Footer/>
    
    
    </>
  )
}
