import { motion, AnimatePresence } from "framer-motion";

import { useContext, useEffect, useRef } from "react";
import { ModalContext } from "../../context/ModalContext";
import {createPortal} from "react-dom"

export default function Modal({children, title, open, onClose}) {

    const dialog = useRef()
    
    useEffect(()=>{
        const modal = dialog.current;
        if(open){
            modal.showModal()
        }

        return ()=>modal.close()


    },[open])


    return createPortal(
        <motion.dialog 
        ref={dialog} 
        onClose={onClose}>
            {/* Overlay */}
            <motion.div
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40  "
                onClick={onClose}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                
                exit={{ opacity: 0 }}
            />

            {/* Modal */}
            <motion.div
                className="fixed top-1/2 left-1/2 z-50 w-[90%] h-[90%] -translate-x-1/2 -translate-y-1/2 
                        bg-white rounded-2xl p-6 shadow-xl overflow-hidden"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{type: "spring", stiffness: 500}}
            >
                    <div className="flex  justify-end ">
                        <button
                            onClick={onClose}
                            className="flex justify-center items-center   w-7 h-7 bg-green-500 text-white  rounded-full hover:bg-green-600" 
                            >X</button>
                    </div>
                
                {children}
            </motion.div>
        </motion.dialog>,
        document.getElementById("modal")
    );
}