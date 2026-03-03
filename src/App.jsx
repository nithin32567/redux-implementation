import React, { useEffect, useState } from 'react'
import Home from './Home'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { fetchProducts } from './redux/slices/product.slice'

const App = () => {
  const dispatch = useDispatch()


  useEffect(() => {
    dispatch(fetchProducts())
  }, [])
  return (
    <div>
      <Home />
    </div>
  )
}

export default App