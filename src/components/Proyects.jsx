
import React, { useContext } from 'react'
import  {ModalContext}  from '../../context/ModalContext'


import Carrousel from './gallery/Carrousel'

export default function Proyects() {
    

  return (
    <div className='w-full h-full' >
        <Carrousel animation="slide"/>
        

    </div>
  )
}
