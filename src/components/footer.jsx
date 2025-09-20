import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export const Footers = () => {
    const footerRef = useRef(null);
    const secondRef = useRef(null)
    const thirdRef = useRef(null)

    useGSAP(() => {
        gsap.from(footerRef.current, {
            opacity: 0,
            y: 50,
            stagger: 0.2,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: footerRef.current,
                start: "top 80%", // animation starts when footer is 80% from top of viewport
                end: "bottom 20%",
                toggleActions: "play none none reverse",
            },
        });
        gsap.from(secondRef.current, {
            opacity: 0,
            y: 30,
            stagger: 0.2,
            duration: 3,
            delay: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: footerRef.current,
                start: "top bottom",
            },
        })
        gsap.from('.thirdRef', {
            opacity: 0,
            scale: 0,
            stagger: 0.2,
            duration: 6,
            delay: 3,
            ease: "back.out(1.7)",
            scrollTrigger: {
                trigger: '.thirdRef',
                start: "top bottom",
            },

        })
        gsap.from('.fourthRef', {
            opacity: 0,
            scale: 0,
            stagger: 0.2,
            duration: 9,
            delay: 6,
            ease: "back.out(1.7)",
            scrollTrigger: {
                trigger: '.fourthRef',
                start: "top bottom",
            },

        })
        gsap.from(thirdRef.current, {
            opacity: 0,
            y: 20,
            duration: 12,
            delay:9,
            ease: "power2.out",
            scrollTrigger: {
                trigger:thirdRef.current,
                start: "top bottom",
            }
        })
    })





    return (
        <div ref={footerRef} className="w-full bg-black h-full">
            <div className="py-[200px]">
                <h1 className="text-white text-center font-aerial font-bold text-4xl" ref={secondRef}>Wizards</h1>
                <div className="flex justify-center">
                    <h1 className="text-white px-6 py-4 thirdRef">Home</h1>
                    <h1 className="text-white px-6 py-4 thirdRef">About</h1>
                    <h1 className="text-white px-6 py-4 thirdRef">Services</h1>
                    <h1 className="text-white px-6 py-4 thirdRef">Contact</h1>
                </div>
                <div className="flex justify-center items-center px-4 mx-4">
                    <div className="mx-4 h-[40px] w-[40px] rounded-full border border-[#ffffffc2] flex items-center justify-center text-[#ffffffc2] fourthRef">
                        <i className="ri-facebook-box-fill"></i>
                    </div>
                    <div className="mx-4 h-[40px] w-[40px] rounded-full border border-[#ffffffc2] flex items-center justify-center text-[#ffffffc2] fourthRef">
                        <i className="ri-twitter-line"></i>
                    </div>
                    <div className="mx-4 h-[40px] w-[40px] rounded-full border border-[#ffffffc2] flex items-center justify-center text-[#ffffffc2] fourthRef">
                        <i className="ri-instagram-fill"></i>
                    </div>
                </div>
                <div>
                    <p className="text-[#ffffffc2] text-center my-[20px]" ref={thirdRef}>
                        CopyRight <i className="ri-copyright-line"></i> All Rights are Reserved|
                    </p>
                </div>
            </div>
        </div>
    );
};
