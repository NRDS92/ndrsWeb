import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import deskDynamicsImg from "../../assets/DeskDynamics.webp"
import juphopraImg from "../../assets/Juphora.webp"
import wundRepairImg from "../../assets/WundRepair.webp"


const PROYECT_DATA = [
    {   
        imgUrl: deskDynamicsImg,
        title: "Desk Dynamics",
        description: "COLAB -  Posture Reminder app that ensures you'll never forget to change your sitting posture regularly ",
        caracteristics: ["MUI components integration", "SEO optimization"],
        link:"https://deskdynamics.com/en/"
    },
    {
        imgUrl: juphopraImg,
        title: "Juphora",
        description: "E-commerce web app - natural skin care products. ",
        caracteristics: ["Integrated Stripe payments and Cloudinary image uploads", "Designed REST APIs with Node.js and MongoDB", "Implemented authentication and role-based access"],
        link:"https://www.wundrepair.com/"
    },
    {
        imgUrl: wundRepairImg,
        title: "Wund Repair",
        description: "Landing Page for Wundrepair - Dedicated Landing page for one product. ",
        caracteristics: ["Integration with stripe for payments.", "Segure Api for HTTP requests.", "Admin Panel to manage orders and products","Designed REST APIs with Node.js and MongoDB"],
        link:"https://www.wundrepair.com/"
    },
    
];

export default function Carrousel(animation) {

    const [currentIndex, setCurrentIndex] = useState(0)
    const timeOut = useRef(null)

    const resetTimeOut = ()=>{
            if (timeOut.current) {
        clearTimeout(timeOut.current);
        }
    }

    useEffect(() => {
        resetTimeOut();

        // Cambio automático cada 5 segundos
        timeOut.current = setTimeout(() => {
        nextSlide();
        }, 5000);

        return () => {
        resetTimeOut();
        };
    }, [currentIndex]);

    function nextSlide(){
        const isLastSlide = currentIndex === PROYECT_DATA.length - 1;
        const newIndex = isLastSlide ? 0 : currentIndex + 1
        setCurrentIndex(newIndex)
    }

    return (
        <div className='h-full flex justify-center items-center flex-col overflow-hidden [mask-image:linear-gradient(to_right,rgba(0,0,0,0),rgba(0,0,0,1)_2%,rgba(0,0,0,1)_98%,rgba(0,0,0,0))]'>
            <AnimatePresence mode='wait'>
                <motion.div 
                key={currentIndex}
                    className=' ' 
                    initial={
                        animation === "fade"
                            ? { opacity: 0 }
                            : { x: 300, opacity: 0 }
                        }
                        animate={
                        animation === "fade"
                            ? { opacity: 1 }
                            : { x: 0, opacity: 1 }
                        }
                        exit={
                        animation === "fade"
                            ? { opacity: 0 }
                            : { x: -300, opacity: 0 }
                        }
                        transition={{ duration: 0.6 }}
                        >
                <div className='  flex flex-col md:flex-row gap-10 p-2 rounded-2xl justify-center items-center    '>
                    <div className='md:w-[60%] '>
                        <img src={PROYECT_DATA[currentIndex].imgUrl} alt={PROYECT_DATA[currentIndex].title} className=' w-[400px] h-[200px]  rounded-2xl object-cover'/>
                    </div>
                    <div className=''>
                        <div className='text-white  text-center'>
                            <h3 className=' font-bold text-lg md:mt-2'>{PROYECT_DATA[currentIndex].title}</h3>
                            <p className=' text-sm mb-2'>{PROYECT_DATA[currentIndex].description}</p>
                        </div>
                        <div className='text-white  text-center'>
                            <ul className='text-sm text-left list-disc px-3'>
                            {PROYECT_DATA[currentIndex].caracteristics.map((item, index)=>(
                                <li  key={index}>{item}</li>
                            ))}
                            </ul>
                        </div>
                    
                        <div className=' flex font-bold  p-1  bg-[#2cde73] mt-1 rounded-2xl  '>
                            <a   className='text-center m-auto '
                        href={PROYECT_DATA[currentIndex].link}  target='blank'>
                            Check the site
                        </a>
                        </div>
                            
                            

                    </div>
                    
                </div>
                </motion.div>
                    
            </AnimatePresence>
        
            <div className='flex gap-1 justify-center mt-2  '>
                {PROYECT_DATA.map((item,index)=>{
                    
                    return <div key={index}
                                onClick={()=> setCurrentIndex(index)}
                                className={` w-3 h-3 ${currentIndex === index ? "bg-white border border-primary-purple" : "bg-[#2cde73]"} rounded-4xl cursor-pointer `}></div>
                    
                })}
            </div>
            
        </div>
    )
}