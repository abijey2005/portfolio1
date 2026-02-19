import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
export default function About() {
    useEffect(()=>{
        AOS.init({
            duration:800,
            once:false,
        })
    },[])
    return(
        <section id="about" className="flex flex-col md:flex-row bg-secondary px-5">
            <div className="md:w-1/2 py-5">
            <img data-aos="fade-right" data-aos-delay="100" src="https://raw.githubusercontent.com/jvlcode/react-tailwind-portfolio/refs/heads/master/src/assets/about.png" alt="" />
            </div>
            <div className="md:w-1/2 flex justify-center"> 
            <div className="flex flex-col justify-center text-white">            
                <h1  data-aos="zoom-in" data-aos-delay="200"  className="text-4xl t border-b-4 mb-5 w-[170px] font-bold border-[#200252]">About Me</h1>
                 <p data-aos="zoom-in" data-aos-delay="300"  className="pb-5">Hi my name is Abijey.I am a passionate Python Full Stack Developer with expertise in building scalable web applications.</p>
                 <p data-aos="zoom-in" data-aos-delay="400"  className="pb-5">I have in both frontend and backend development, using technologies like Html,Css,Js React, Tailwind Css.</p>
                 <p data-aos="zoom-in" data-aos-delay="500" className="pb-5">In Backend I know Python  Django..</p>

            </div>

            </div>
        </section>
    )
}