import { AiFillInstagram } from "react-icons/ai";
import { IoMdMail } from "react-icons/io";
import {FaPhoneAlt,FaTwitter,FaLinkedin,FaFacebook,} from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
export default function Contact() {
  useEffect(()=>{
        AOS.init({
            duration:1000,
            once:false,
        })
    },[])
  return (
    <section id="contact" className="relative bg-primary px-5  overflow-hidden">
      <div className="relative  mt-25 max-w-5xl mx-auto grid grid-rows-2 md:grid-cols-2 gap-14 items-start">
        <div>
          <h2 data-aos="fade-right" data-aos-delay="100" className="text-4xl md:text-5xl font-extrabold text-white border-b-4 border-orange-500 inline-block mb-6 tracking-wide">
            Contact Me
          </h2>

          <p data-aos="fade-right" data-aos-delay="200" className="text-gray-300 mb-10 max-w-md leading-relaxed">
            If you want to discuss opportunities, collaborations, or just say
            hello — feel free to reach out.
          </p>

          <div className="space-y-5">
            <div data-aos="fade-right" data-aos-delay="300" className="flex items-center gap-4 text-gray-300 hover:text-white transition group">
              <IoMdMail className="text-orange-500 text-xl group-hover:scale-110 transition" />
              <span>hello@globesprint.com</span>
            </div>

            <div data-aos="fade-right" data-aos-delay="400" className="flex items-center gap-4 text-gray-300 hover:text-white transition group">
              <FaPhoneAlt className="text-orange-500 text-lg group-hover:scale-110 transition" />
              <span>+919342231127</span>
            </div>
          </div>
        </div>
        <div>
          <h3 data-aos="zoom-in" data-aos-delay="500" className="text-white font-semibold text-xl mb-6 tracking-wide">Connect with me </h3>

          <div className="flex gap-6">
            <a data-aos="fade-left" data-aos-delay="600" href="https://www.facebook.com/"target="_blank"rel="noopener noreferrer" aria-label="Facebook"
              className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 text-gray-400 text-xl hover:bg-orange-500 hover:text-white hover:-translate-y-1 hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-300">
              <FaFacebook />
            </a>
            <a data-aos="zoom-in" data-aos-delay="700" href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 text-gray-400 text-xl hover:bg-orange-500 hover:text-white hover:-translate-y-1 hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-300">
              <AiFillInstagram />
            </a>

            <a data-aos="zoom-in" data-aos-delay="800" href="https://www.linkedin.com/in/abijey-p-5b7173355/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 text-gray-400 text-xl hover:bg-orange-500 hover:text-white hover:-translate-y-1 hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-300">
              <FaLinkedin />
            </a>

            <a data-aos="zoom-in" data-aos-delay="900" href="https://x.com/" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 text-gray-400 text-xl hover:bg-orange-500 hover:text-white hover:-translate-y-1 hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-300">
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
