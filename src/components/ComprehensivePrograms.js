import React, { useEffect, useRef, useState } from "react";
import {
  Check,
} from "lucide-react";

import earlyStem from "../assets/images/program6.jpg";
import juniorStem from "../assets/images/program3.jpg";
import advancedStem from "../assets/images/program7.jpg";
import researchStem from "../assets/images/program12.jpg";

const programs = [
  {
    grade: "Grade 1–2",
    title: "Early STEM Program",
    description:
      "Prepare preschool and kindergarten students for school and by building confidence and social skills while igniting their STEM journey.",
    points: [
      "Hands-on early learning tools, beginner logic and curiosity.",
      "Basic mechanical principles, gears, levers, pulleys, wheels and axles.",
      "Investigating force, balance, fine motor skills and problem solving through design.",
      "STEM integration, collaboration and fun.",
    ],
    image: earlyStem,
    color: "bg-[#159d92]",
  },
  {
    grade: "Grade 3–5",
    title: "Junior STEM Program",
    description:
      "Develop foundational engineering and science skills through structured robotics and hands-on electronics exploration.",
    points: [
      "Introduction to sensors, motors, and basic electronics.",
      "Build simple machines and robotic structures.",
      "Coding basics with visual block-based tools.",
      "Creative design challenges and STEM project showcases.",
    ],
    image: juniorStem,
    color: "bg-[#203f73]",
  },
  {
    grade: "Grade 6–10",
    title: "Advanced STEM & AI Program",
    description:
      "Dive into AI, coding, electronics and robotics with industry-relevant tools, structured curriculum and competitive platforms.",
    points: [
      "Arduino, Raspberry Pi and microcontroller projects.",
      "AI fundamentals: voice recognition, object detection, ML basics.",
      "Drone technology, space science and electronics labs.",
      "National and international competition participation.",
    ],
    image: advancedStem,
    color: "bg-[#ff7818]",
  },
  {
    grade: "Grade 8–12",
    title: "Research & Innovation Program",
    description:
      "Equip senior students with advanced R&D skills through humanoid robotics, industrial AI, Python programming and maker space tools.",
    points: [
      "Humanoid robots, hexapods and robotic arms — GUI & Python coding.",
      "3D printing, laser cutting, mini lathe and advanced maker tools.",
      "Industry expert sessions and real-world problem solving.",
      "Innovation fest, hackathons and global competitions.",
    ],
    image: researchStem,
    color: "bg-[#203f73]",
  },
];

const ComprehensivePrograms = () => {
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
      className="p-common xl-screen-padding p-top p-bottom pt-header relative w-full bg-white overflow-hidden"
    >
      <div>
        {/* HEADER */}
        <div className={`text-center transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-small uppercase tracking-[1.5px] text-[#ff7818] font-semibold mb-3">
            By Grade
          </p>

          <h2 className="text-[#202238] text-[22px] md:text-[24px] lg:text-[28px] font-bold leading-tight">
            Comprehensive STEM Programs
          </h2>

          <p className="mx-auto mt-3 text-body leading-[1.5] text-[#7a88a4]">
            Structured learning paths designed for every stage of a student's journey.
          </p>
        </div>

        {/* PROGRAM CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px] mt-[32px]">
          {programs.map((program, index) => {
            // Left side cards (index 0, 2) - Left se aayenge
            // Right side cards (index 1, 3) - Right se aayenge
            const isLeftCard = index % 2 === 0;
            
            return (
              <div
                key={index}
                className={`
                  relative
                  bg-white
                  border
                  border-[#e2e7ef]
                  rounded-[14px]
                  overflow-hidden
                  min-h-[220px]
                  transition-all duration-700 ease-out
                  ${isVisible ? 'opacity-100 translate-x-0' : isLeftCard ? 'opacity-0 -translate-x-12' : 'opacity-0 translate-x-12'}
                `}
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
                {/* Color Bar */}
                <div className={`${program.color} h-[36px] px-[16px] flex items-center`}>
                  <span className="text-white text-body font-semibold px-[14px] py-[6px] rounded-[4px]">
                    {program.grade}
                  </span>
                </div>

                <div className="relative min-h-[184px]">
                  {/* LEFT CONTENT - Text */}
                  <div className="w-[68%] px-[16px] py-[14px] pr-[8px]">
                    <h3 className="text-[#202238] text-[18px] md:text-[20px] lg:text-[20px] font-bold leading-[1.25]">
                      {program.title}
                    </h3>

                    <p className="text-[#73819a] text-[15px] md:text-[16px] lg:text-[15px] leading-[1.5] mt-[8px]">
                      {program.description}
                    </p>

                    <div className="mt-[10px] space-y-[6px]">
                      {program.points.map((point, pointIndex) => (
                        <div key={pointIndex} className="flex items-start gap-[8px]">
                          <div className="w-[18px] h-[18px] rounded-full bg-[#fff3e6] flex items-center justify-center shrink-0 mt-[1px]">
                            <Check size={10} strokeWidth={2.5} className="text-[#f47c20]" />
                          </div>
                          <p className="text-[#5f6e87] text-[13px] leading-[1.4]">
                            {point}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* RIGHT CONTENT - Image */}
                  <div className="absolute right-0 top-0 w-[32%] h-full overflow-hidden">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-full object-cover block"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ComprehensivePrograms;