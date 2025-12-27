
import {motion} from "framer-motion"

import GridItem from './GridItem'
import Title from './UI/Title'
import meImg from "../assets/me.png"
import logoImg from "../assets/ndrsLogoWithe.png"
import FloatingShape from './UI/FloatingShape'


import ComponentsLibrary from './ComponentsLibrary'
import LoopItem from "./TextAnimations/HorizontalLoop/LoopItem"
import Proyects from "./Proyects"

const techstack = [
    "fa-react",
    "fa-js",   
    "fa-html5",
    "fa-css",
    "fa-node-js",
    "fa-github",
]

export default function BentoGrid() {
    
  return (
    <div className='md:h-screen flex justify-center items-center bg-linear-to-br from-[#40836a] to-[#183D3D] overflow-hidden' 
    >
        <div className='flex flex-col md:grid md:grid-cols-10 grid-rows-10 gap-2 md:gap-4 h-full w-full px-3 md:px-8 pt-4 pb-6   relative '>
            <FloatingShape
                color={"bg-green-500"} size={"w-64 h-64"} top="-5%" left="10%" delay={0} /> 
            <FloatingShape
                color="bg-lime-500" size="w-48 h-48" top="40%" left="60%" delay={3} />
            <FloatingShape
                color="bg-lime-500" size="w-32 h-32" top="45%" left="-10%" delay={4} />
            <FloatingShape
                color="bg-emerald-500" size="w-48 h-48" top="20%" left="10%" delay={5} />
            <FloatingShape
                color="bg-green-500" size="w-32 h-32" top="25%" left="80%" delay={1} />
            
            <div className='col-span-10 row-span- bg-primary-dark  rounded-3xl flex justify-between items-center px-5'>
                <div>
                    <img className=' w-[70px]' src={logoImg} alt='ANDRS Logo'/>
                </div>
                <div className="flex gap-2">
                    <a href="https://www.linkedin.com/in/ndrs-perdomo/" target="blank"><i  className={`fa-brands fa-linkedin text-white hover:text-[#2cde73] text-2xl`}></i></a>
                    <a href="https://github.com/NRDS92" target="blank"><i  className={`fa-brands fa-github text-white hover:text-[#2cde73] text-2xl`}></i></a>
                </div>
            </div>
            <GridItem className='col-span-7 row-span-5  bg-primary-dark  flex flex-col  gap-2'>
                <div className='flex  justify-between'>
                    <Title className=" ">Proyects</Title>
                    <motion.i 
                animate={{
                    rotate: [0, 5, -5, 5, -5, 0],
                }}
                transition={{
                    duration: 0.8, 
                    ease: "easeInOut",
                    repeat: Infinity, 
                }}
                className="fa-solid fa-screwdriver-wrench text-[#2cde73] text-xl " ></motion.i>
                </div>
                <Proyects/>
                
            </GridItem>
            <GridItem className='col-span-3 row-span-8 bg-primary-dark flex justify-center items-center flex-col'>
                <motion.div 
                initial={{ opacity: 1, scale: 2 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 5, type: 'spring' }}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                className='col-span-3 row-span-5 p-4 text-[#2cde73] rounded-3xl flex flex-col justify-between items-center text-center '>
                    <img className='[mask-image:linear-gradient(black_60%,transparent)] w-[50%]' src={meImg} alt='Andres Perdomo'/>
                    <h3 className='text-4xl font-shadow font-bold bg-linear-to-r from-[#93B1A6] to-[#2cde73] bg-clip-text text-transparent '>Andres Perdomo</h3>
                    <h1 className='text-xl font-semibold font-shadow '>Frontend Developer</h1>
                <p className="text-white text-justify mt-2 font-patrick">Developer with experience building real-world web applications using React and TypeScript. (Mostly)</p>
                <p className="text-white text-justify font-patrick"> Strong focus on clean UI, maintainable component architecture, and API integrations. Background in engineering and product-oriented development, with experience delivering production-ready features in Agile environments.</p>

                </motion.div>
            </GridItem>
            <GridItem className=' col-span-3 row-span-4 bg-primary-dark flex flex-col justify-center items-center'>
                <div className='flex justify-between  w-full my-3'>
                    <Title >Components</Title> 
                    <motion.i className="fa-solid fa-tablet-screen-button text-[#2cde73] text-3xl"></motion.i>
                </div>
                <ComponentsLibrary /> 
            </GridItem>
            <GridItem className='col-span-4 row-span-4 font-patrick bg-[#5C8374] flex justify-center items-center flex-col'>
                <h3 className='font-bold text-center text-xl text-primary-dark '>Do you need a website, an app, or AI to do the work no one else wants to do?</h3>
                <p>Perfect, because that's exactly what I do while you focus on… whatever it is you're doing.</p>
                <p>Contact me and let's build something that works so well it seems like magic <span className='font-semibold'>(or luck, but just say it was me)</span>.</p>
                <h2 className='font-shadow text-5xl bg-linear-to-r from-[#b1ffb5] to-[#03d430] bg-clip-text text-transparent'>Contact me!</h2>
            </GridItem>
            <GridItem className='col-span-3 row-span-1 bg-primary-dark flex justify-center items-center  '>
                <LoopItem upperMarquee={techstack} duration={20} reverse={false} size={"xl"} gap={5} />
            </GridItem>
        </div>
    </div>
  )
}
