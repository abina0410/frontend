import react from 'react'
import axios from 'axios'
import product from './Product'
import {useState,useEffect} from 'react'
const Products = () => {
    const [data,SetData]=useState([])
    const url="https://fakestoreapi.com/products"

    useEffect(()=>{
            const fetchData= async ()=>{
                try {
                    const response = await axios.get(url)
                    setData(response.data.data)
                } catch (error) {
                    console.log(error)
                    
                }
            }
            fetchData()

    },[])
  return (
    <div>
      Products
    </div>
  )
}

export default Products