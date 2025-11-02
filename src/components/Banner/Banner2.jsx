import React from 'react'
import BannerPng from "../../assets/fruit-plate2.png"
import { FadeUp } from '../../../utility/animation'
import { motion } from 'framer-motion'

const Banner2 = () => {
  return (
    <section className=''>
    <div className='container grid  grid-cols-1 md:grid-cols-2 space-y-8 md:space-y-0 py-14 md:py-24'>
      {/* Banner  image*/}
    
      <div className='flex flex-cols justify-center'>
        <div className='text-center md:text-left space-y-4 lg:max-w-[400px]'>
             < motion.h1 
             variants={FadeUp(0.7)}
                initial="hidden"
                animate="visible"
                viewport={{once:true}}
             className='text-3xl lg:text-6xl font-bold uppercase'>ONLINE FRUIT STORE</motion.h1>
          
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
                   transition={{ duration:3, delay:1.5}}
       >Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt expedita, iusto dicta officia commodi eius.</motion.p>
       
                < motion.div 
                variants={FadeUp(1.1)}
                initial="hidden"
                animate="visible"
                className='flex justify-center md:justify-start '>
                  <button className=' btn bg-red-700 py-2 px-3 rounded-xl'>
                   Download the App
                  </button>
                </motion.div>
        </div>
      </div>
     < div className=' flex justify-center items-center '>
        < motion.img
                 initial={{opacity:0, x:200,rotate:75}}
                whileInView={{opacity:1,x:0,rotate:0}}
                transition={{ duration:2,delay:0.5}}
                 viewport={{once:true}}
        src ={BannerPng} alt="" className='w-[350px] md:max-w-[500px] h-full object-cover drop-shadow' />
      </div>
    </div>
    </section>
   
  )
}

export default Banner2
