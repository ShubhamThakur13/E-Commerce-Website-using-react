import React, { useContext, useEffect } from 'react'
import { MyContextHandler } from '../Context/MyApplicationcontext'
import axios from 'axios'
import ProductList from '../Components/ProductList'

const Home = () => {
  let  {Data, setData}=  useContext(MyContextHandler)
    useEffect( () => {
   (async() => {     try {
            let response = await axios.get('https://fakestoreapi.com/products');
            console.log(response.data);
            setData(response.data)
            
        } catch (error) {
            console.log('Error Occur in API', error);
            
    }})()
    }, [])
  return (
    <div>
        {Data.map((elem)=> {
            return <ProductList product={elem} key={elem.id}/>
        })}
    </div>
  )
}

export default Home
