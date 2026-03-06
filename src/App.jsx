import React from 'react'
import Navbar from './components/Navbar/Navbar'
import MainSection from './components/MaineSection/MainSection'
import Footer from './components/Footer/Footer'
import ProductList from './components/ProductList/ProductList'
import Login from './components/Login/Login'
import Signup from './components/Signup/Signup'
import Counter from './counter'

const App = () => {

  return (
    <>
      <Navbar />
      <Counter/>
      {/* <MainSection/> */}
      {/* <ProductList/> */}
      {/* <Signup /> */}
      {/* <Login /> */}
      <Footer />
    </>

  )
}

export default App