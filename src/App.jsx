import React from 'react'
import Hero from './components/hero/Hero'
import Header from './components/header/Header'
import Products from './components/products/Products'
import User from './components/users/User'

const App = () => {
  return (
    <div>
      <Header/>
      <Hero/>
      <Products/>
      <User/>
    </div>
  )
}

export default App