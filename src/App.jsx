import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Navbar } from './components/navbar'
import "remixicon/fonts/remixicon.css";
import { HeroSection } from './components/herosection';
import { AboutUs } from './components/aboutsection';
import { Services } from './components/services';
import { Contact } from './components/contactus';
import { Footers} from './components/footer'
// import { BrowserRouter, Route, Routes } from 'react-router-dom';
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
 
    <Navbar/>
    <div className="w-full h-full mx-0 px-0 py-0 my-[30px]">
  {/* Hero Section - Full Width */}
  <section className="w-full">
    <HeroSection />
  </section>

  {/* About Us - Responsive Padding */}
  <section className="w-full px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 py-12">
    <AboutUs />
  </section>

  {/* Services - Grid Layout on Larger Screens */}
  <section className="w-full px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 py-12">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <Services />
    </div>
  </section>

  {/* Contact - Centered and Responsive */}
  <section className="w-full px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 py-12">
    <div className="max-w-4xl mx-auto">
      <Contact />
    </div>
  </section>

  {/* Footer - Full Width */}
  <footer className="w-full">
    <Footers />
  </footer>
</div>
    
    </>
  )
}

export default App
