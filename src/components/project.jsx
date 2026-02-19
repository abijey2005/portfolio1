import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
export default function Project (){
     useEffect(()=>{
            AOS.init({
                duration:800,
                once:false,
            })
        },[])

    return(
        <>
        <section id="projects" className="flex flex-col py-20 px-5 justify-center bg-primary text-white">
            <div className="w-full">
            <div className="flex flex-col px-10 py-5">
                <h1 data-aos="fade-right" data-aos-delay="100" className="text-4xl t border-b-4 mb-5 w-[150px] font-bold border-[#200252]">Projects</h1>
                <p data-aos="fade-right" data-aos-delay="200" className="font-bold text-2xl">These are some of my best projects,i have built these with React,Tailwind Css</p>
                </div>
            </div>
            <div className="w-full">
            <div className="flex flex-col md:flex-row px-10 gap-5">
                <div className="relative group">
                    <img data-aos="zoom-in" data-aos-delay="300" className="md:h-[300px] w-[500px]" src="https://raw.githubusercontent.com/jvlcode/react-tailwind-portfolio/refs/heads/master/src/assets/ecommerce-websites.jpg" alt="" />
                    <div className="absolute inset-0 left-0 right-0 bottom-0 top-0 bg-secondary opacity-0  duration-500 hover:opacity-100">
                        <h1 className="text-center py-25 px-5 text-2xl font-bold">A Ecommerce Website, Built with Front-End</h1>

                    </div>
                </div>
                <div className="relative">
                    <img data-aos="zoom-in" data-aos-delay="400" className="md:h-[300px] w-[500px]"  src="https://raw.githubusercontent.com/jvlcode/react-tailwind-portfolio/refs/heads/master/src/assets/food-ecommerce.jpg" alt="" />
                    <div className="absolute left-0 right-0 bottom-0 top-0 bg-secondary opacity-0  duration-500 hover:opacity-100">
                        <h1 className="text-center py-25 px-5 text-2xl font-bold">Food Ecommerce Website Like Swiggy, Built with Front-End</h1>
                        
                    </div>
                </div>
                <div className="relative">
                    <img data-aos="zoom-in" data-aos-delay="500" className="md:h-[300px] w-[500px]"  src="https://raw.githubusercontent.com/jvlcode/react-tailwind-portfolio/refs/heads/master/src/assets/website-blog.jpg" alt="" />
                    <div className="absolute left-0 right-0 bottom-0 top-0 bg-secondary opacity-0  duration-500 hover:opacity-100">
                        <h1 className="text-center py-25 px-5 text-2xl font-bold">Basic Blog Website, Built with Front-End</h1>  
                    </div>
                </div>
                </div>
            </div>
        </section>
        </>
    )
}