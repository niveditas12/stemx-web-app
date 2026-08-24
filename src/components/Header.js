import React, { useState } from "react";
import logo from '../assets/images/logo.png';
import { Menu, X } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const Header = ({ onRequestDemo }) => {  
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  
  const menuItems = [
    { name: "Home", path: "/" },
    { name: "LEtsGO Store", path: "/products" },
    { name: "School Programmes", path: "/school-programs" },
    { name: "Robotics & AI", path: "/robotics-ai" },
    { name: "Channel Partner", path: "/channel-partner" },
    { name: "Online Programs", path: "/online-programs" },
  ];

  const handleNavigation = (path) => {
    navigate(path);
    setIsOpen(false);
  };

  const handleRequestDemo = () => {
    setIsOpen(false);
    if (onRequestDemo) {
      onRequestDemo();  
    }
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="w-full bg-[#102650] border-b-[3px] border-[#f58220] p-common sticky top-0 z-50">
      <div className="mx-auto h-[72px] flex items-center justify-between">
        <div
          className="flex items-center shrink-0 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <img
            src={logo}
            alt="STEMx"
            className="w-[80px] md:w-[90px] h-auto object-contain"
          />
        </div>

        <nav className="hidden lg:flex items-center gap-[30px] ml-auto mr-[30px]">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={() => handleNavigation(item.path)}
              className={`
                text-white 
                text-menu
                font-medium 
                tracking-[0.2px]
                whitespace-nowrap 
                hover:text-[#f58220] 
                transition-colors 
                duration-200
                relative
                after:content-['']
                after:absolute
                after:bottom-[-4px]
                after:left-0
                after:w-0
                after:h-[2px]
                after:bg-[#f58220]
                after:transition-all
                after:duration-300
                hover:after:w-full
                cursor-pointer
                bg-transparent
                border-none
                ${isActive(item.path) ? 'text-[#f58220] after:w-full' : ''}
              `}
            >
              {item.name}
            </button>
          ))}
        </nav>

        <button
          onClick={handleRequestDemo}
          className={`
            hidden lg:flex
            bg-[#f58220]
            hover:bg-[#e87513]
            text-white
            text-btn
            font-semibold
            tracking-[0.3px]
            px-[18px]
            py-[8px]
            rounded-[6px]
            whitespace-nowrap
            transition-all
            duration-200
            hover:scale-105
            hover:shadow-lg
          `}
        >
          Request Demo
        </button>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-white p-2"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-[#102650] border-t border-[#f58220]/30 py-4 px-4">
          <nav className="flex flex-col space-y-2">
            {menuItems.map((item, index) => (
              <button
                key={index}
                onClick={() => handleNavigation(item.path)}
                className={`
                  text-white 
                  text-menu 
                  font-medium 
                  hover:text-[#f58220] 
                  transition-colors 
                  py-2 
                  border-b 
                  border-white/10 
                  text-left 
                  bg-transparent 
                  border-none
                  ${isActive(item.path) ? 'text-[#f58220]' : ''}
                `}
              >
                {item.name}
              </button>
            ))}
            <button
              onClick={handleRequestDemo}
              className={`
                bg-[#f58220]
                hover:bg-[#e87513]
                text-white
                text-btn
                font-semibold
                tracking-[0.3px]
                px-[22px]
                py-[10px]
                rounded-[6px]
                w-full
                transition-all
                duration-200
                mt-2
              `}
            >
              Request Demo
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;