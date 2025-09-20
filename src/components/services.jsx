import { useRef } from 'react'
import first from '../assets/clients.png'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from "gsap/all";
export const Services = () => {
    const firstRef = useRef(null)
    const imgRef = useRef(null)
    gsap.registerPlugin(ScrollTrigger)
    useGSAP(() => {
        gsap.from('.h3', {
            scale: 0.5,        // start bigger
            opacity: 0,         // optional fade in
            duration: 1.5,
            ease: "power2.out",
            scrollTrigger: {
                trigger: '.h3',        // use the element itself
                start: "top 90%",               // when top of img is at 90% viewport
                end: "top 60%",                 // finish earlier in viewport
                scrub: true,
                markers: true,
            }
        })
        gsap.from('.first', {
            opacity: 0,
            delay: 3,
            duration: 4,
            stagger: 0.5,
            y: 3,
            x: 4,
            scrollTrigger: {
                trigger: '.first',        // use the element itself
                start: "top 90%",               // when top of img is at 90% viewport
                end: "top 60%",                 // finish earlier in viewport
                scrub: true,
                markers: true,
            }

        })
        gsap.from('.icon', {
            opacity: 0,
            delay: 7,
            duration: 11,
            stagger: 0.5,
            y: 3,
            x: 4,
            scrollTrigger: {
                trigger: '.icon',        // use the element itself
                start: "top 90%",               // when top of img is at 90% viewport
                end: "top 60%",                 // finish earlier in viewport
                scrub: true,
                markers: true,
            }

        })
        gsap.from('.heading', {

            opacity: 0,
            delay: 7,
            duration: 11,
            stagger: 0.5,
            y: 3,
            x: 4,
            scrollTrigger: {
                trigger: '.heading',        // use the element itself
                start: "top 90%",               // when top of img is at 90% viewport
                end: "top 60%",                 // finish earlier in viewport
                scrub: true,
                markers: true,
            }

        })
        gsap.from('.para', {

            opacity: 0,
            delay: 12,
            duration: 18,
            stagger: 0.5,
            y: 3,
            x: 4,
            scrollTrigger: {
                trigger: '.para',        // use the element itself
                start: "top 90%",               // when top of img is at 90% viewport
                end: "top 60%",                 // finish earlier in viewport
                scrub: true,
                markers: true,
            }
        })
        gsap.from(imgRef.current, {
            opacity: 0,
            scale: 0.9,
            duration: 1,
            ease: "power2.inOut",
            position: 'sticky',
            scrollTrigger: {
                trigger: imgRef.current,        // use the element itself
                start: "top 90%",               // when top of img is at 90% viewport
                end: "top 60%",                 // finish earlier in viewport
                scrub: true,
                markers: true,
            }
        })
    })
    return (
        <>
            <div className={`w-full h-auto my-[20px] py-[50px] px-0`}>
                <h3 className="text-center text-3xl my-4  h3 ">KEY FEATURES</h3>
                <h2 className="text-center text-4xl my-4 h3">Build the best product</h2>
                <div className="flex items-center ">
                    <div className="w-1/2 flex  ">
                        <div className="w-1/2 mb-[30px] bg-[#a6b3bf61] mx-4 first" >

                            <div className="w-[100px] h-[100px] rounded-full bg-[#a6b3bf61] my-auto mx-auto pb-[20px] my-[10px] icon flex items-center justify-center ">

                                <i class="ri-paint-brush-fill  text-6xl px-[35px] pt-[20px]"></i>
                            </div>
                            <h2 className="text-center my-[10px] text-xl my-[30px] heading">WEB DESIGN</h2>
                            <p className="text-center my-[30px] text-md italic para ">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus architecto at amet non consequatur quos similique earum voluptates explicabo molestias?</p>
                        </div>
                        <div className="w-1/2 mb-[30px] bg-[#a6b3bf61] mx-4 first">

                            <div className="w-[100px] h-[100px] rounded-full bg-[#a6b3bf61] my-auto mx-auto pb-[20px]  my-[10px] icon flex items-center justify-center">

                                <i class="ri-file-copy-2-line  text-6xl px-[35px] pt-[20px]"></i>
                            </div>
                            <h2 className="text-center my-[10px] text-xl  my-[30px]  heading">Marketing</h2>
                            <p className="text-center my-[30px] text-md italic para">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus architecto at amet non consequatur quos similique earum voluptates explicabo molestias?</p>
                        </div>

                    </div>
                    <div>
                        <img src={first} ref={imgRef} />
                    </div>
                </div>
                <div className="w-1/2 flex first ">
                    <div className="w-1/2 mb-[30px] bg-[#a6b3bf61] mx-4">

                        <div className="w-[100px] h-[100px] rounded-full bg-[#a6b3bf61] my-auto mx-auto pb-[20px] my-[10px] icon flex items-center justify-center ">

                            <i class="ri-flask-line  text-6xl px-[35px] pt-[20px]"></i>
                        </div>
                        <h2 className="text-center my-[10px] text-xl my-[30px] heading ">PhotoGraphy</h2>
                        <p className="text-center my-[30px] text-md italic para ">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus architecto at amet non consequatur quos similique earum voluptates explicabo molestias?</p>
                    </div>
                    <div className="w-1/2 mb-[30px] bg-[#a6b3bf61] mx-4">

                        <div className="w-[100px] h-[100px] rounded-full bg-[#a6b3bf61]  mx-auto pb-[20px]  my-[10px] icon flex items-center justify-center ">

                            <i class="ri-store-line  text-6xl px-[35px] pt-[20px]"></i>
                        </div>
                        <h2 className="text-center my-[10px] text-xl  my-[30px] heading">Support</h2>
                        <p className="text-center my-[30px] text-md italic para">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus architecto at amet non consequatur quos similique earum voluptates explicabo molestias?</p>
                    </div>
                </div>
            </div>
        </>
    )
}