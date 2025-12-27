import React from 'react'
import { motion } from 'framer-motion'

export default function LoopItem({upperMarquee, duration,reverse, size, gap}) {

        const direction = !reverse ? 0 : "-100%";
        const animateTo = !reverse ? "-100%" : 0;
    return (
        <div className={` flex gap-${gap?gap:"5"} [mask-image:linear-gradient(to_right,rgba(0,0,0,0),rgba(0,0,0,1)_20%,rgba(0,0,0,1)_80%,rgba(0,0,0,0))] overflow-hidden`}>
            <motion.div 
            className={`flex shrink justify-between gap-${gap?gap:"5"}`}
            initial={{ x: direction }}
            animate={{ x: animateTo }}
            transition={{duration: duration, repeat: Infinity, ease: "linear"}}
            >
                {upperMarquee.map((icon, index) => (
                    <i key={index} className={`fa-brands   ${icon} text-[#2cde73] text-${size?size:"9xl"}`}></i>
                ))}
                
            </motion.div>
            <motion.div 
            className={`flex shrink justify-between gap-${gap?gap:"5"}`}
            initial={{ x: direction }}
            animate={{ x: animateTo }}
            transition={{duration: duration, repeat: Infinity, ease: "linear"}}
            >
                {upperMarquee.map((icon, index) => (
                    <i key={index} className={`fa-brands ${icon} text-[#2cde73] text-${size?size:"9xl"}`}></i>
                ))}
            </motion.div>
        </div>
    )
}
