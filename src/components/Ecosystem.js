import React, { useEffect, useRef, useState } from "react";
import {
  Trophy,
  BookOpen,
  BarChart3,
  Cpu,
  UsersRound,
  Wrench,
} from "lucide-react";

const ecosystemItems = [
  {
    title: "International Competitions & Innovation Festival",
    description:
      "A global platform that showcases young innovators through competitions and an innovation festival.",
    icon: Trophy,
  },
  {
    title: "Structured Curriculum with LMS System",
    description:
      "An integrated curriculum supported by a Learning Management System for effective learning.",
    icon: BookOpen,
  },
  {
    title: "Plode Learning & Assessment System",
    description:
      "A comprehensive system to track student progress and performance through assessments.",
    icon: BarChart3,
  },
  {
    title: "Coding and AI Platform",
    description:
      "A platform designed to equip students with future-ready programming and AI skills.",
    icon: Cpu,
  },
  {
    title: "Teacher Development Program",
    description:
      "A program aimed at empowering educators with the skills and knowledge they need.",
    icon: UsersRound,
  },
  {
    title: "Hands-On AI and Robotics Kits",
    description:
      "Interactive kits that provide hands-on learning experiences in AI and robotics.",
    icon: Wrench,
  },
];

const Ecosystem = () => {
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
      className="p-common p-top xl-screen-padding p-bottom pt-header relative w-full bg-[#f7f9fc] overflow-hidden"
    >
      <div>
        {/* HEADER */}
        <div className={`text-center max-w-[700px] mx-auto transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-small uppercase tracking-[1.5px] text-[#ff7818] font-semibold mb-3">
            Our Ecosystem
          </p>
          <h2 className="text-[#202238] text-[22px] md:text-[24px] lg:text-[28px] font-bold leading-tight">
            A Unique Ecosystem for Holistic
            <br />
            21st Century Education
          </h2>

          <p className="mx-auto mt-3 max-w-[800px] text-body leading-[1.5] text-[#7a88a4]">
            Our comprehensive ecosystem integrates cutting-edge technology,
            structured learning, and hands-on experience to prepare students
            for the future of innovation and technology.
          </p>
        </div>

        {/* ECOSYSTEM CARDS */}
        <div className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-3
          gap-[20px]
          mt-[32px]
        ">
          {ecosystemItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className={`
                  bg-white
                  border
                  border-[#e2e7ef]
                  rounded-[20px]
                  px-[18px]
                  py-[20px]
                  min-h-[130px]
                  flex
                  items-start
                  gap-[14px]
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:shadow-[0_6px_18px_rgba(0,0,0,0.07)]
                  transition-all duration-500 ease-out
                  ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
                `}
                style={{ transitionDelay: `${index * 0.08}s` }}
              >
                <div className="
                  shrink-0
                  rounded-[16px]
                  px-[14px]
                  py-[14px]
                  bg-[#fff3e8]
                  flex
                  items-center
                  justify-center
                ">
                  <Icon
                    size={25}
                    strokeWidth={1.8}
                    className="text-[#ff7818]"
                  />
                </div>

                <div className="flex-1">
                  <h3 className="text-[18px] md:text-[20px] lg:text-[20px] font-semibold leading-[1.2]">
                    {item.title}
                  </h3>

                  <p className="text-[15px] md:text-[16px] lg:text-[15px] leading-[1.4] text-[#7b89a4] mt-[8px]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Ecosystem;