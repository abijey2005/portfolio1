import "./cd.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

export default function Skills() {
  useEffect(()=>{
          AOS.init({
              duration:800,
              once:false,
          })
      },[])

  return (
    <>    
    <div id="skills" className="skills-wrapper flex flex-col items-center md:flex-row overflow-hidden ">
  <div data-aos="fade-up" data-aos-delay="100" className="skills-title mt-2 ">My Skills:</div>

  <div data-aos="zoom-in" data-aos-delay="200" className="skills-marquee">
    <div className="skills-track">
      <div className="skill">
        <img src="https://www.svgrepo.com/show/303205/html-5-logo.svg" />
        <span>HTML</span>
      </div>
      <div className="skill">
        <img src="https://www.svgrepo.com/show/303481/css-3-logo.svg" />
        <span>CSS</span>
      </div>
      <div className="skill">
        <img src="https://www.svgrepo.com/show/303206/javascript-logo.svg" />
        <span>JavaScript</span>
      </div>
      <div className="skill">
        <img src="https://www.svgrepo.com/show/303157/react-logo.svg" />
        <span>React</span>
      </div>
      <div className="skill">
        <img src="https://www.svgrepo.com/show/327361/logo-firebase.svg" />
        <span>Firebase</span>
      </div>
      <div className="skill">
        <img src="https://www.svgrepo.com/show/353782/git-icon.svg" />
        <span>Git</span>
      </div>
      <div className="skill">
        <img src="https://www.svgrepo.com/show/361509/github-logo.svg" />
        <span>Github</span>
      </div>
      <div className="skill">
        <img src="https://www.svgrepo.com/show/353657/django-icon.svg" />
        <span>Django</span>
      </div>
      <div className="skill">
        <img src="https://www.svgrepo.com/show/452091/python.svg" />
        <span>Python</span>
      </div>
      <div className="skill">
        <img src="https://www.svgrepo.com/show/331760/sql-database-generic.svg" />
        <span>SQL</span>
      </div>
    </div>
  </div>
</div>
</>


  );
}
