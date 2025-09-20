import { useGSAP } from '@gsap/react'
import first from '../assets/clients.png'
import gsap from 'gsap'
import { useRef } from 'react'

export const HeroSection = () => {
  const firstRef = useRef(null)
  const paraRef = useRef(null)
  const btnRef = useRef(null)
  const imgRef = useRef(null)

  // Counter refs
  const yearsRef = useRef(null)
  const projectsRef = useRef(null)
  const satisfiedRef = useRef(null)

  const tl = gsap.timeline()

  useGSAP(() => {
    let yearsObj = { val: 0 }
    let projectsObj = { val: 0 }
    let satisfiedObj = { val: 0 }

    // Animations
    tl.from(firstRef.current, {
      opacity: 0,
      delay: 0.5,
      duration: 1.2,
      y: 40,
      filter: 'blur(20px)',
      ease: "power2.out",
    })
      .from(paraRef.current, {
        opacity: 0,
        duration: 1,
        y: 30,
        filter: 'blur(15px)',
        ease: "power2.out",
      }, "-=0.5")
      .from(btnRef.current, {
        opacity: 0,
        duration: 1,
        y: 20,
        filter: 'blur(10px)',
        ease: "power2.out"
      }, "-=0.5")
      .from(imgRef.current, {
        opacity: 0,
        scale: 0.9,
        duration: 1,
        ease: "power2.inOut",
      }, "-=0.8")

    // Counter animations
    tl.to(yearsObj, {
      val: 12,
      duration: 2,
      ease: "power1.out",
      onUpdate: () => {
        yearsRef.current.textContent = Math.floor(yearsObj.val)
      }
    }, "-=0.5")

    tl.to(projectsObj, {
      val: 28,
      duration: 2,
      ease: "power1.out",
      onUpdate: () => {
        projectsRef.current.textContent = Math.floor(projectsObj.val) + "K"
      }
    }, "-=2")

    tl.to(satisfiedObj, {
      val: 95,
      duration: 2,
      ease: "power1.out",
      onUpdate: () => {
        satisfiedRef.current.textContent = Math.floor(satisfiedObj.val) + "%"
      }
    }, "-=2")
  })

  return (
    <div className='flex flex-col md:flex-row items-center justify-between px-6 md:px-10 lg:px-16 py-10'>
      
      {/* Left Side */}
      <div className="w-full md:w-1/2 md:pr-6">
        <h1 className="my-5 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-light leading-tight" ref={firstRef}>
          Let's Work Together to Create Wonders with Us
        </h1>
        <p className="font-serif text-justify text-base sm:text-lg text-gray-600" ref={paraRef}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti fugiat facere eos qui, sequi dicta beatae! 
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center md:justify-start gap-4 my-6" ref={btnRef}>
          <button className="px-5 py-2.5 rounded-3xl bg-purple-500 text-white hover:bg-white hover:text-purple-500 hover:border hover:border-purple-500 transition-all duration-300">
            Let's Talk
          </button>
          <button className="px-5 py-2.5 rounded-3xl bg-purple-500 text-white hover:bg-white hover:text-purple-500 hover:border hover:border-purple-500 transition-all duration-300">
            Start Project
          </button>
        </div>

        {/* Stats Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 my-8">
          <div className="text-center sm:text-left">
            <h1 className="text-3xl sm:text-4xl font-bold" ref={yearsRef}>0</h1>
            <label className="text-sm sm:text-md text-slate-400">Years Experience</label>
          </div>
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl font-bold" ref={projectsRef}>0</h1>
            <label className="text-sm sm:text-md text-slate-400">Projects Success</label>
          </div>
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl font-bold" ref={satisfiedRef}>0</h1>
            <label className="text-sm sm:text-md text-slate-400">Satisfied Rate</label>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="w-full md:w-1/2 flex justify-center mt-8 md:mt-0" ref={imgRef}>
        <img src={first} alt="hero" className="w-full max-w-md md:max-w-lg lg:max-w-xl object-contain" />
      </div>
    </div>
  )
}
