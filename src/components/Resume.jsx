import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
export default function Resume(){
    useEffect(()=>{
                AOS.init({
                    duration:800,
                    once:false,
                })
            },[])
    return(
       <>
        <section id="resume" className="flex flex-col md:flex-row bg-secondary px-5 py-15">
            <div className="md:w-1/2  py-5 flex justify-center">
            <img data-aos="fade-right" data-aos-delay="100" className="w-[300px]"  src="https://raw.githubusercontent.com/jvlcode/react-tailwind-portfolio/refs/heads/master/src/assets/resume.jpg" alt="" />
            </div>
            <div className="md:w-1/2 flex justify-center"> 
            <div className="flex flex-col justify-center text-white">            
                <h1 data-aos="zoom-in" data-aos-delay="300" className="text-4xl t border-b-4 mb-5 w-[140px] font-bold border-[#200252]">Resume</h1>
                 <p  data-aos="zoom-in" data-aos-delay="300" className="pb-5">You can view my resume <a   className ="bg-primary px-5 py-2 font-bold  hover:border-white rounded" href="#">Download</a></p>
            </div>

            </div>
        </section>
       </> 
    )
}