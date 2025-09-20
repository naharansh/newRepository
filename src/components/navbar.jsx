import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useEffect, useRef } from 'react';
export const Navbar = () => {
    const textRef = useRef(null);
    const navre=useRef(null)
    // const btnRef=useRef(null)
   const itemone=useRef(null)
   const second=useRef(null)
   const third=useRef(null)
   const fourth=useRef(null)

// useEffect(() => {
//   const firstresult = itemone.current.innerText;
//   console.log(typeof firstresult); // string
// var result=''
//   firstresult.split("").forEach((char) => {
//     result=result+`<span>${char}</span>`
//   });
//   console.log(result)
//   itemone.current.innerHTML=result;
  
// }, []);
  useGSAP(() => {
            gsap.from(textRef.current, {
                opacity: 0,
                duration: 1.5,
                y: 20,
                delay: 0.5,
                stagger:0.5
            });
            gsap.from(navre.current,{
                opacity:0,
                y:+40,
                stagger:-1,
                duration:2.5,
                delay:0.5

            })
            gsap.from(second.current,{
                opacity:0,
                duration:3,
                delay:1,
                borderRadius:'20px'
            })
           
        })       
    

    return (
        <>
            <div className="flex justify-between items-center sticky top-0 z-5000 bg-[#f2f2f2] rounded-xl shadow-md  ">
                <h1 className="text-3xl font-display font-normal " ref={textRef}><i className="ri-gemini-fill text-4xl"></i>Wizards</h1>
                <ul className="flex px-0 mx-0 "ref={navre}  >
                    <li className="mx-4 my-4 px-6 py-4 transition delay-150 duration-300 linear hover:bg-[#b4d2be] rounded-full" >Home</li>
                    <li className="mx-4 my-4 px-4 py-4 transition delay-150 duration-300 linear hover:bg-[#b4d2be] rounded-full" ref={second}>About</li>
                    <li className="mx-4 my-4 px-4 py-4 transition delay-150 duration-300 linear  hover:bg-[#b4d2be] rounded-full" ref={third}>Services</li>
                    <li className="mx-4 my-4 px-4 py-4 transition delay-150 duration-300 linear  hover:bg-[#b4d2be] rounded-full" ref={fourth}>Contact us</li>


                </ul>
                <div className="flex justify-center items-center mx-[20px]" ref={second}>
                    <button className="px-3 py-3 text-xl border border-green-400 rounded-xl  font-normal text-green-400 transition delay-200 duration-600 ease-in-out  hover:bg-green-300  hover:text-white cursor-pointer">Request For the Demo</button>
                </div>
            </div>
        </>
    )
}