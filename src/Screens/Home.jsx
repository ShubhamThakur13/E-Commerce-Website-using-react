import React, { useContext, useEffect } from 'react'
import { MyContextHandler } from '../Context/MyApplicationcontext'
import axios from 'axios'
import ProductCart from '../Components/ProductCart'

const Home = () => {
  let  {Data, setData}=  useContext(MyContextHandler)
    useEffect( () => {
   (async() => {
         try {
            let response = await axios.get('https://api.escuelajs.co/api/v1/products');
            console.log(response.data);
            setData(response.data)
            
        } catch (error) {
            console.log('Error Occur in API', error);
            
    }})()
    }, [])
  return (
    <div className='p-2 grid grid-cols-[1fr_1fr_1fr_1fr] gap-1'>
      {Data.map((elem)=>{
        return <ProductCart product={elem} key={elem.id}/>
      })}
    </div>
  )
}

export default Home
