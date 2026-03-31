import axios from 'axios'
import React, { useContext, useEffect } from 'react'
import { MyContextHandler } from '../Context/MyApplicationcontext'
import { useParams } from 'react-router-dom'

const ProductDetails = () => {

   let id = useParams();
   console.log(id);
   

   let {Product, setProduct} = useContext(MyContextHandler)
    useEffect(() => {
      (async()=>{
        try{
        let response = await axios.get(`https://api.escuelajs.co/api/v1/products/${id}`);
        console.log(response);
        setProduct(response)
        }
        catch(error){
            console.log("ProductDetiles", error);
        }
      })()
    }, [])
    
  return (
    <div>
        <h1>{Product}</h1>
    </div>
  )
}

export default ProductDetails
