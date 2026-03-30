import { createContext, useState } from "react";

export let MyContextHandler =  createContext();

export let MyContextProvider = ({children}) => {
    const [Data, setData] = useState([])
    return <MyContextHandler.Provider value={{Data, setData}}>{children}</MyContextHandler.Provider>
}