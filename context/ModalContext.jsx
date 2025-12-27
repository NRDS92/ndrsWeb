import { createContext, useState } from "react";


export const ModalContext = createContext({})

export function ModalProvider({children}){
    const [showModal, setShowModal] = useState("")
    const openComponentsModal = ()=>{
        setShowModal("components")
    }
    const openProyectsModal = ()=>{
        setShowModal("proyects")
    }
    const closeModal = ()=>{
        setShowModal("")
        console.log("cerrar")
    }
    console.log(showModal)
    const value ={
        openComponentsModal,
        openProyectsModal,
        closeModal,
        showModal,
    }

    return (
        <ModalContext.Provider value={value}>
            {children}
        </ModalContext.Provider>
    )
}