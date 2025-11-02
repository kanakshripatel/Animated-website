import React from "react";
import { motion } from "framer-motion";
import BannerPng from "../../assets/banner-bg.jpg"
import {FadeLeft} from '../../../utility/animation';

const bgStyle={
    backgroundImage:`url(${BannerPng})`,
    backgroundPosition:"center",
    backgroundSize:"cover",
    
    backgroundRepeat:"no-repeat",
};
const Banner3 = () => {
  return (
   <section className=''>
    <div 
    style={bgStyle}
    className='container grid  grid-cols-1 md:grid-cols-2 space-y-6 ml-20 py-14 rounded-3xl'>
      {/* black div image*/}
     <div></div>
    {/* bRANd iMAGE */}
      <div className='flex flex-cols justify-center'>
        <div className='text-center md:text-left space-y-4 lg:max-w-[400px]'>
             < motion.h1 
             variants={FadeLeft(0.9)}
                initial="hidden"
                whileInView="visible"
                viewport={{once:true}}
                  transition={{ duration:5, delay:5}}
             className='text-3xl lg:text-6xl font-bold uppercase'>
                Get Fresh Fruits Today
                </motion.h1>
          
          < motion.p
           variants={FadeLeft(0.7)}
                initial="hidden"
                whileInView="visible"
                viewport={{once:true}}
                  transition={{ duration:4, delay:5 }}
          >Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat, inventore, doloremque sint ullam asperiores facilis, omnis nam provident vel quae eos aspernatur possimus debitis eveniet culpa aliquam neque totam iure iusto! Id voluptate perferendis assumenda corrupti cum molestias est qui nulla. Eaque odio nobis id aspernatur soluta veniam quod ipsam vel incidunt ducimus ex, rerum, consequatur magni recusandae praesentium blanditiis!</motion.p>
       
      
                < motion.div 
                variants={FadeLeft(0.9)}
                initial="hidden"
                animate="visible"
                  transition={{ duration:4, delay:5 }}
                className='flex justify-center md:justify-start '>
                  <button className=' btn bg-red-700 py-2 px-3 rounded-xl'>
                  Order Now

                  </button>
                </motion.div>
        </div>
      </div>
         </div>
        </section>
       
      )
}

export default Banner3