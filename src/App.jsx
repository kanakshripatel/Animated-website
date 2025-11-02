
import Banner from './components/Banner/Banner.jsx';
import Hero from './components/Hero/Hero.jsx';
import Menus from './components/Menus/Menus.jsx';
import Navbar from "./components/Navbar/Navbar.jsx";
import ResponsiveMenu from './components/Navbar/ResponsiveMenu.jsx';
import Banner2 from './components/Banner/Banner2.jsx';
import Banner3 from './components/Banner/Banner3.jsx';
import Footer from './components/Footer/Footer.jsx';


const App = () => {
  return (
    <>
      <main className="overflow-text-hidden">
        <Navbar />
       <Hero/>
      <Menus/>
<Banner/>
<Banner2/>
<Banner3/>
<Footer/>



    
<ResponsiveMenu/>

         </main>
    </>
  )
}

export default App
