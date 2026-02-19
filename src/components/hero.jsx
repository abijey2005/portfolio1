import { AiOutlineTwitter } from "react-icons/ai";
import { FaFacebookSquare } from "react-icons/fa";
import { BsLinkedin } from "react-icons/bs";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";

export default function Hero() {
  const fullText = "I'm a Front-end Developer.";
  const [text, setText] = useState("");

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
    })

    setText("")

    let i =0;
    const interval = setInterval(() => {
      setText((prev) => prev + fullText.charAt(i));
      i++;
      if (i >= fullText.length) {
        clearInterval(interval)
      }
    }, 3000 / fullText.length)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="hero" className="flex flex-col md:flex-row px-5 py-32 bg-primary justify-center">
      <div className="md:w-1/2 flex flex-col">
        <h1 data-aos="zoom-in" className="text-white text-6xl hero-font leading-tight">
          Hi,<br />
          I'm <span className="text-black">Abijey</span>
        </h1>
        <p className="text-2xl font-bold italic mt-4 text-co  tracking-wide min-h-[32px]">
          {text}
          {text.length < fullText.length}
        </p>
        <div className="flex py-10 space-x-5">
          <a className="hover:text-white transition"><AiOutlineTwitter size={40} /></a>
          <a className="hover:text-white transition"><FaFacebookSquare size={40} /></a>
          <a className="hover:text-white transition"><BsLinkedin size={40} /></a>
        </div>
      </div>
      <img data-aos="zoom-in" data-aos-delay="300" className="md:w-1/3 mt-10 md:mt-0" src="https://github.com/jvlcode/react-tailwind-portfolio/blob/master/src/assets/hero.png?raw=true" alt=""/>
    </section>
  )
}
