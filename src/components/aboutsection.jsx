import { useRef } from "react";
import style from "./style.module.css";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

export const AboutUs = () => {
  const firstref = useRef(null);
  const secondref = useRef(null);
  const data = useRef(null);
  const background = useRef(null);

  useGSAP(() => {
    // Background fade
    gsap.from(background.current, {
      opacity: 0,
      duration: 1,
      scrollTrigger: {
        trigger: background.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    // Heading fade-in
    gsap.from(data.current, {
      opacity: 0,
      y:4,
      scrollTrigger: {
        trigger: data.current,
        start: "top 80%",
        end: "top 30%",
        scrub: true,
      },
    });

    // Paragraph animations
    gsap.from([firstref.current, secondref.current], {
      opacity: 0,
      y: 4,
      stagger: 0.3,
      scrollTrigger: {
        trigger: ".first", // multiple elements
        start: "top 80%",
        end: "top 60%",
        scrub: true,
      },
    });

    // Animate images
    gsap.utils.toArray(".imgs").forEach((img) => {
      gsap.from(img, {
        opacity: 0,
        scale: 0.9,
        duration: 1,
        ease: "power2.out",
         immediateRender: false,
        scrollTrigger: {
          trigger: img,
          start: "top 90%",
          end: "top 70%",
          scrub: true,
        },
      });
    });

    // Animate headings
    gsap.utils.toArray(".heading").forEach((head) => {
      gsap.from(head, {
        opacity: 0,
        x: 3,
        filter: "blur(20px)",
        duration: 1.5,
        scrollTrigger: {
          trigger: head,
          start: "top 85%",
          end: "top 65%",
          scrub: true,
        },
      });
    });
  });

  return (
    <>
      <div
        ref={background}
        className={`w-full ${style.first} h-[40vh] my-[20px] py-[50px] px-0`}
      >
        <div className="bg-[#02020291] mx-[200px] mb-0 ">
          <h1 className="text-white text-center text-6xl font-light mb-[20px]">
            ABOUT US
          </h1>
          <p className="text-center px-[30px] my-[15px] px-[80px] ">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit...
          </p>
        </div>
      </div>

      <h3 className="text-center my-4 text-3xl p-4" ref={data}>
        WHO WE ARE
      </h3>

      <div className="flex w-full mt-[40px]">
        <div className="w-1/3 mx-3 rounded-md shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1757252800867-2e78e08a6d53"
            className="rounded-md imgs"
          />
          <h2 className="my-3 text-2xl pl-2 heading">History Of TATE</h2>
          <p className="text-xl text-justify pl-2 first overflow-hidden" ref={firstref}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit...
          </p>
        </div>

        <div className="w-1/3 mx-3 rounded-md shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1506747958701-808cb3805b0f"
            className="my-1 rounded-md imgs"
          />
          <h2 className="my-3 text-2xl pl-2 heading">
            Our commitment to race equality
          </h2>
          <p className="text-xl text-justify pl-2 first" ref={secondref}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit...
          </p>
        </div>

        <div className="w-1/3 mx-3 rounded-md shadow-2xl">
          <img
            src="https://plus.unsplash.com/premium_photo-1701181947338-02e4c55514d6"
            className="my-1 rounded-md imgs"
          />
          <h2 className="my-3 text-2xl pl-2 heading">Access to Information</h2>
          <p className="text-xl text-justify pl-2 first">
            Lorem ipsum dolor sit amet consectetur adipisicing elit...
          </p>
        </div>
      </div>
    </>
  );
};
