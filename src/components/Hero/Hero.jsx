import React from 'react'
import {IoBagHandleOutline} from "react-icons/io5";
import HeroPng from "../../assets/image1.png";
import LeafPng from  "../../assets/image3.png";
import {motion}from "framer-motion";
import { FadeRight } from '../../../utility/animation';

const Hero = () => {
  return (
    
  <section>
    <div className='container grid grid-cols-1 md:grid-col-2 min-h[650px] relative'>
        {/* brand info */}
        <div className=' flex flex-col justify-center py-15 md:py-2 relative z-10'>
            <div className='text-center md:text-left space-y-7 lg:max-w-[450px]'>
                < motion.h1
                variants={FadeRight(0.6)}
                initial="hidden"
                animate="visible"
              
                 className='text-7xl  lg:max-7xl font-bold leading-relaxed xl:leading-loose font-averia'>
                  Healthy
                <br />
               Fresh<span className='text-orange-500'>Fruits!</span>
                </motion.h1>
                < p className='text-2xl tracking-wide'>Order Now For Fresh Healthy Life</p>
                <motion.p 
                variants={FadeRight(0.6)}
                initial="hidden"
                animate="visible"
                className='text-gray-400'>Healthy and yummy food for fresh morning breakfast 
                  Eat daily for good health and mind Order now and get 20%off
                   on your first order
                   
                   </motion.p>


                   {/* button create  */}

                < motion.div 
                variants={FadeRight(1.3)}
                initial="hidden"
                animate="visible"
                className='flex justify-center md:justify-start'>
                  <button className=' btn bg-red-600 flex items-center gap-2 rounded-xl py-1 px-2 text-white hover:bg-green-700 '>
                    <span>
                      <IoBagHandleOutline/>
                    </span>
                    Order Now

                  </button>
                </motion.div>
            </div>
        </div>
{/* Hero image */}
<div className='flex-justify-center items-center  '>
  < motion.img 
  initial={{opacity:0,x:200,rotate:75}}
  animate={{opacity:1,x:0,rotate:0}}
  transition={{duration:1,delay:0.2}}
  src={HeroPng} alt="" className='w-[350px] md:w-[550px] drop-shadow absolute top-15 md:right-1/6'/>
</div>
<div className='absolute top-14 md:top-1 right-1/2 blur-sm opacity-80 rotate-[40deg]' >
  {/* lEAF IMAGE */}
  <  motion.img 
  initial={{opacity:0,y:-200,rotate:75}}
  animate={{opacity:1,y:0,rotate:0}}
  transition={{duration:1,delay:1.5}}
  src={LeafPng} alt="" 
  className='w-lg md:max-w[250px]' />
</div>
    </div>
  </section>
  )
}

export default Hero
