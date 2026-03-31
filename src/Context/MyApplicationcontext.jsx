import { createContext, useState } from "react";

export let MyContextHandler =  createContext();

export let MyContextProvider = ({children}) => {
    const [Data, setData] = useState([]);
    const [Product, setProduct] = useState()
    return <MyContextHandler.Provider value={{Data, setData, Product, setProduct}}>{children}</MyContextHandler.Provider>
}