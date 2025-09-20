import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useGSAP } from "@gsap/react";

export const Contact = () => {
  gsap.registerPlugin(ScrollTrigger);

  const formRef = useRef(null);
  const imgRef = useRef(null);

  useGSAP(() => {
    
    gsap.from(formRef.current, {
      opacity: 0,
      scale: 0.8,          // start smaller
      y: 50,               // slight upward movement
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: formRef.current,
        start: "top 80%",  // animation starts when top of element hits 80% of viewport
        end: "top 60%",
        markers:true
      },
    });

    
    gsap.from(imgRef.current, {
      opacity: 0,
      scale: 0.8,
      y: 50,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: imgRef.current,
        start: "top 80%",
        end: "top 60%",
        markers:true
      },
    });
  });

  return (
    <div className="flex flex-col min-h-screen">
      <section className="flex-1 flex flex-col md:flex-row items-center justify-center py-16 px-4 gap-8">
        <div className="w-full max-w-lg p-8" ref={formRef}>
          <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
            Contact Us
          </h2>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <textarea
              placeholder="Your Message"
              rows="4"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              type="submit"
              className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition"
            >
              Send Message
            </button>
          </form>
        </div>

        <div className="w-full max-w-lg p-8" ref={imgRef}>
          <img
            src="https://media.istockphoto.com/id/2167515200/photo/hands-holding-business-card.webp?a=1&b=1&s=612x612&w=0&k=20&c=95eKMjjo09-ERFr36dbXnYxS-Fs9oUWTHl8lDWUWwtg="
            className="w-full rounded-lg shadow-lg"
          />
        </div>
      </section>
    </div>
  );
};