import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { useEffect } from "react";

const NavBar = () => {
  const [toggleState, setToggleState] = useState(false);

  const updateToggleState = () => {
    setToggleState(!toggleState);
  };

  const [activeSection, setActiveSection] = useState("home");

  // Custom styling function (Your exact logic)
  const getStyles = (id) =>
    activeSection === id
      ? "bg-blue-500 text-white p-2 rounded-lg shadow transition-all duration-300"
      : "hover:text-gray-500 font-medium p-2 transition-all duration-300 cursor-pointer";

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Height of your navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  // This part highlights the button AUTOMATICALLY when you scroll
  useEffect(() => {
    const sections = ["home", "about", "projects", "contacts"];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.6 }
    ); // 60% of section must be visible

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="bg-black p-5 text-gray-300">
        {/* desktop navigation */}
        <div>
          <div className="flex justify-between items-center text-center">
            <h1 className="pl-5">
              <button
                className="text-blue-500 font-semibold text-[20px]"
                onClick={updateToggleState}
              >
                Nhlamulo Mokwena
              </button>
            </h1>
            <div className="hidden md:block">
              <div className="text-gray-300 flex justify-between items-center space-x-10">
                <button
                  onClick={() => scrollToSection("home")}
                  className={getStyles("home")}
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className={getStyles("about")}
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("projects")}
                  className={getStyles("projects")}
                >
                  Projects
                </button>
                <button
                  onClick={() => scrollToSection("contacts")}
                  className={getStyles("contacts")}
                >
                  Contacts
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* mobile navigation */}
      <div>
        {toggleState ? (
          <div className="block md:hidden">
            <div className="bg-black flex justify-center p-5">
              <div className="block md:hidden">
                <ul className="text-gray-300 flex flex-col space-y-8 w-full">
                  <button
                    onClick={() => scrollToSection("home")}
                    className={getStyles("home")}
                  >
                    Home
                  </button>
                  <button
                    onClick={() => scrollToSection("about")}
                    className={getStyles("about")}
                  >
                    About
                  </button>
                  <button
                    onClick={() => scrollToSection("projects")}
                    className={getStyles("projects")}
                  >
                    Projects
                  </button>
                  <button
                    onClick={() => scrollToSection("contacts")}
                    className={getStyles("contacts")}
                  >
                    Contacts
                  </button>
                </ul>
              </div>
            </div>
          </div>
        ) : (
          ""
        )}
      </div>
    </>
  );
};

export default NavBar;
