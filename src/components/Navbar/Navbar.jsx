import React from 'react';
import { FaLeaf } from "react-icons/fa";
import { MdMenu, MdOutlineShoppingCart } from 'react-icons/md';
import ResponsiveMenu from './ResponsiveMenu';
import { motion } from 'framer-motion';


  const NavbarMenu=[
    {
        id:1,
        title:"Home",
        link:"#",

    },
     {
        id:2,
        title:"Product",
        link:"#",

    },
     {
        id:3,
        title:"About",
        link:"#",

    },
     {
        id:4,
        title:"shop",
        link:"#",

    },
     {
        id:5,
        title:"contacts",
        link:"#",

    },
  ];
const Navbar = () => {
    const [open,setOpen]=React.useState(false);
   
  return (
     <>
   <nav>
    < motion.div 
    initial={{opacity:0}}
    animate={{opacity:1}}
    transition={{duration:0.5, delay:0.5}}
    className="container flex justify-between items-center py-4 md:pt-4">
      {/* logo section */}
        <div className='text-2xl flex item-center gap-2 font-bold uppercase'>
          <p className="text-red-600">Fruit</p>
           <p className="text-orange-400">Store</p>
           <FaLeaf className ="text-green-500" />
        </div>
        {/* menu section */}
        <div className='hidden md:block'>
            <ul className='flex items-center gap-6 text-gray-600'>
                {NavbarMenu.map((menu)=>(
                <li key={menu.id} className='text-xl'>
                    <a href={menu.link} className='inline-block py-1 px-3 hover:text-red-400 hover:shadow-[0_3px_0_-1px_#ef4444] font-semibold'>{menu.title}
                    </a>
                </li>
                ))}
                <button className='text-2xl hover:bg:red-300 hover:text-white-400 rounded-full p-2 duration-200'>
                <MdOutlineShoppingCart/>
                </button>
            </ul>
        </div>
        {/* mobile veiw menu section */}
        <div className="md.hidden" onClick={()=>
            setOpen(!open)
        }>
        <MdMenu className='text-4xl'/>
        </div>
    </motion.div>
   </nav>
 {/* MObile menu section // */}

<ResponsiveMenu open={open}/>

</>
   
  );
};

export default Navbar
