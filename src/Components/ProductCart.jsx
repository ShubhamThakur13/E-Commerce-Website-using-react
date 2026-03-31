import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ProductDetails from '../Screens/ProductDetails'

const ProductCart = ({product}) => {

  let navigate = useNavigate();
  return (
    <div className='p-3 w-[350px] border-2'>
      <img src={product.images} alt="" />
      <h1>{product.title}</h1>
      <p>${product.price}</p>
      <button onClick={() => navigate("/Product/10")
      } className='px-3 py-2 bg-amber-600 text-white rounded-xl'>Add Cart</button>
    </div>
  )
}

export default ProductCart
