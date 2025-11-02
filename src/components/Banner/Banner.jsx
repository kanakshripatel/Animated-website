import React from 'react'
import { FadeUp } from '../../../utility/animation'
import BannerPng from "../../assets/fruits-splash.png"
import { motion } from 'framer-motion'

const Banner = () => {
  return (
    <section className='bg-orange-100'>
    <div className='container grid  grid-cols-1 grid-cols-2 space-y-6 md:space-y-0 py-14 '>
      {/* Banner  image*/}
      <div className=' flex justify-center items-center'>
        < motion.img
                 initial={{opacity:0,scale:0.5}}
                animate={{opacity:1,scale:1}}
                transition={{type:"spring",stiffness:200,delay:1.5}}
        src ={BannerPng} alt="" className='w-[300px] md:max-w-[400px] h-full object-cover drop-shadow' />
      </div>
      <div className='flex flex-cols justify-center'>
        <div className='text-center md:text-left space-y-4 lg:max-w-[400px]'>
             < motion.h1 
             variants={FadeUp(0.6)}
                initial="hidden"
                animate="visible"
                viewport={{once:true}}
             className='text-3xl lg:text-6xl font-bold uppercase'>Brand Info</motion.h1>
          
          < motion.p
           variants={FadeUp(0.8)}
                initial="hidden"
                animate="visible"
                viewport={{once:true}}
          >Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat, inventore, doloremque sint ullam asperiores facilis, omnis nam provident vel quae eos aspernatur possimus debitis eveniet culpa aliquam neque totam iure iusto! Id voluptate perferendis assumenda corrupti cum molestias est qui nulla. Eaque odio nobis id aspernatur soluta veniam quod ipsam vel incidunt ducimus ex, rerum, consequatur magni recusandae praesentium blanditiis!</motion.p>
       
       < motion.p
        variants={FadeUp(0.9)}
                initial="hidden"
                animate="visible"
                viewport={{once:true}}
       >Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt expedita, iusto dicta officia commodi eius.</motion.p>
       
                < motion.div 
                variants={FadeUp(1.6)}
                initial="hidden"
                animate="visible"
                className='flex justify-center md:justify-start '>
                  <button className=' btn bg-red-700 py-2 px-3 rounded-xl'>
                    Learn more

                  </button>
                </motion.div>
        </div>
      </div>
    </div>
    </section>
   
  )
}

export default Banner
