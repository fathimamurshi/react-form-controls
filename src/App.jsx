import React from 'react'
import Navbar from './components/Navbar/Navbar'
import MainSection from './components/MaineSection/MainSection'
import Footer from './components/Footer/Footer'
import ProductList from './components/ProductList/ProductList'

const App = () => {
  return (
    <>
     <Navbar/>
    <MainSection/>
    <ProductList/>
    <Footer/>  
    </>

  )
}

export default App