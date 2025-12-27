import React from 'react'
import {motion} from 'framer-motion'
import LoopItem from './LoopItem'

function MarqueeItem() {
    const upperMarquee = [
        "fa-linkedin",
        "fa-github",
        "fa-youtube",
        "fa-instagram",
        "fa-tik-tok",
        "fa-twitter",
        "fa-facebook",
        "fa-reddit",
        "fa-pinterest",
        "fa-snapchat",
        "fa-twitch",
        "fa-discord"
        
    ]
    

    return (
        <div className='container '>
        <LoopItem upperMarquee={upperMarquee} duration={30} reverse={false} />
        <LoopItem upperMarquee={upperMarquee} duration={30} reverse={true} />
        </div>
    )
}

export default function HorizontalLoop() {
  return (
    <div className='w-full  text-white flex justify-center items-center overflow-hidden'>

        <MarqueeItem />
    </div>
  )
}
