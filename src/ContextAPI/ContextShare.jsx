import React, { createContext, useState } from 'react'
export const addMenuResponseContext = createContext();
export const editMenuResponseContext = createContext();
export const addItemResponseContext = createContext();
export const editItemResponseContext = createContext();
function ContextShare({children}) {
    const [addMenuResponse, setAddMenuResponse] = useState();
    const [editMenuResponse, setEditMenuResponse] = useState();
    const [addItemResponse, setAddItemResponse] = useState();
    const [editItemResponse, setEditItemResponse] = useState();
  return (
    <>
    <addMenuResponseContext.Provider value={{addMenuResponse, setAddMenuResponse}}>
        <editMenuResponseContext.Provider value={{editMenuResponse, setEditMenuResponse}}>
            <addItemResponseContext.Provider value={{addItemResponse, setAddItemResponse}}>
                <editItemResponseContext.Provider value={{editItemResponse, setEditItemResponse}}>
                    {children}
                </editItemResponseContext.Provider>
            </addItemResponseContext.Provider>
        </editMenuResponseContext.Provider>
    </addMenuResponseContext.Provider>
    </>
  )
}

export default ContextShare
