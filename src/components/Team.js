import React, { useEffect, useRef, useState } from "react";
import team1 from "../assets/images/Narasimha Naidu_Founder & CEO_India & Abroad_78160 90078_narasimha.naidu@stemxindia.com.jpg";
import team2 from "../assets/images/Praveen Kumar A_Co-Founder & CFO_India & Abroad_96637 41994_praveen.kumar@stemxindia.com.jpg";
import team3 from "../assets/images/Takeshi Ogura.jpg";
import team4 from "../assets/images/Anil Basotra.jpg";
import team5 from "../assets/images/Vidya Kammar_Customer Success Manager_India & Abroad_63025 78042_vidya.kammar@stemxindia.com.jpg";
import team6 from "../assets/images/hamna.jfif";
import team7 from "../assets/images/Lakshmikantha K V_Director Business & Strategy_India & Abroad_72599 81441 _ 7411 185 046_lakshmi.kantha@stemxindia.com.jpg";
import team8 from "../assets/images/Madhu Channaiah Vishwakarma.jpg";
import team9 from "../assets/images/Sankappa Dharwad Finance Manager_.jpg";
import team10 from "../assets/images/Aaqib Amin Mir_Director R&D_India & Abroad_7676096481_aaqibamin.mir@stemxindia.com.jpg";

const team = [
  {
    name: "Narasimha Naidu",
    role: "Founder & CEO",
    image: team1
  },
  {
    name: "Praveen Naidu",
    role: "CFO – India",
    image: team2
  },
  {
    name: "Takeshi Ogura",
    role: "Asia Head – KTC Holdings Japan",
    image: team3
  },
  {
    name: "Anil Basotra",
    role: "Director – KTC Holdings India",
    image: team4
  },
  {
    name: "Vidya",
    role: "Customer Success Manager – India",
    image: team5
  },
  {
    name: "Hamna Febin",
    role: "H R Manager",
    image: team6
  },
  {
    name: "Lakshmikantha",
    role: "Director - Business & Strategy, India",
    image: team7
  },
  {
    name: "Madhu Channaiah Vishwakarma",
    role: "Manager",
    image: team8
  },
  {
    name: "Sankappa Dharwad",
    role: "Finance Manager",
    image: team9
  },
  {
    name: "Aaqib",
    role: "Manager STEM Services – India",
    image: team10
  },
];

const Team = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="p-common xl-screen-padding p-top p-bottom relative w-full bg-white overflow-hidden"
    >
      <div className="mx-auto">
        {/* HEADER */}
        <div className={`text-center transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-small uppercase tracking-[1.5px] text-[#ff7818] font-semibold">
            Our People
          </p>

          <h2 className="text-[#202238] text-[22px] md:text-[24px] lg:text-[28px] font-bold mt-[5px]">
            Core STEMx Team
          </h2>

          <p className="text-[#71809c] text-body mt-[6px] mx-auto">
            Passionate educators, innovators, and operators driving STEM
            education across India and beyond.
          </p>
        </div>

        {/* TEAM CARDS */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-5 gap-x-[20px] gap-y-[28px] mt-7">
          {team.map((member, index) => (
            <div
              key={index}
              className={`
                text-center min-w-0
                transition-all duration-500 ease-out
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
              `}
              style={{ transitionDelay: `${index * 0.06}s` }}
            >
              {/* IMAGE */}
              <div className="w-[160px] h-[160px] md:w-[180px] md:h-[180px] mx-auto mb-[14px] overflow-hidden rounded-[14px] bg-[#d9d9d9] shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.1)] transition-shadow duration-300">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <h3 className="text-body font-semibold mt-[10px] leading-tight">
                {member.name}
              </h3>
              <p className="text-[#71809c] text-small leading-[1.3] mt-[8px]">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;