import React, { useEffect, useState } from 'react'
import Home from './Home'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { setProducts } from './redux/slices/product.slice'

const App = () => {
  const dispatch = useDispatch()





  const fetchProducts = async () => {
    try {

      const response = await axios.get("https://dummyjson.com/products")
      console.log(response.data)
      dispatch(setProducts(response.data.products))

    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])
  return (
    <div>
      <Home />
    </div>
  )
}

export default App