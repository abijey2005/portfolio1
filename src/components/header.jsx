import { useState, useEffect } from "react";
import { Link } from "react-scroll";



export default function Header() {
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const links = [
    { name: "Home", to: "hero" },
    { name: "About", to: "about" },
     { name: "Skills", to: "skills" },
    { name: "Projects", to: "projects" },
    { name: "Resume", to: "resume" },
    { name: "Contact", to: "contact" },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 1)
    };

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300
        ${scrolled ? "bg-gray-900 shadow-md" : "bg-primary"}`}
      >
        <div className="flex justify-between items-center px-5 py-4">
          <div className="h-16 w-16 rounded-full overflow-hidden  ">
          <img className="w-full h-full object-cover " src="https://i.pinimg.com/736x/1a/b1/d3/1ab1d3c3d72f343e2b6096c4e63926f3.jpg" alt="" />
          </div>
          <nav className="hidden md:block">
            <ul className="flex gap-5 text-white px-15">
              {links.map((item) => (
                <li key={item.to} className="relative">
                  <Link
                    to={item.to}
                    spy
                    smooth
                    duration={500}
                    offset={-80}
                    activeClass="nav-active"
                    className="nav-link cursor-pointer transition-colors duration-300"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* HAMBURGER */}
          <button
            onClick={() => setToggle(!toggle)}
            className="md:hidden w-8 h-8 flex flex-col justify-center items-center gap-1.5 z-50"
          >
            <span
              className={`h-0.5 w-6 bg-white transition-all duration-300 ${
                toggle ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`h-0.5 w-6 bg-white transition-all duration-300 ${
                toggle ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-6 bg-white transition-all duration-300 ${
                toggle ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>
      </header>

      {/* MOBILE NAV */}
      <nav
        className={`fixed top-0 left-0 w-full h-1/2 bg-gray-900 z-40 transition-transform duration-500
        ${toggle ? "translate-y-0" : "-translate-y-full"}`}
      >
      <ul className="flex flex-col gap-2 py-4 mt-10 text-white w-full h-full justify-center text-lg">
          {links.map((item) => (
            <li key={item.to} className="w-full text-center">

              <Link
                to={item.to}
                spy
                smooth
                duration={500}
                offset={-80}
                activeClass="nav-active"
                onClick={() => setToggle(false)}
                className="nav-link cursor-pointer transition-colors duration-300"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
