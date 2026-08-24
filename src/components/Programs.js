import React, { useEffect, useRef, useState } from "react";
import {
  Award,
  Wrench,
  Globe2,
  Lightbulb,
  Square,
  Cpu,
  Wind,
  Zap,
  Code2,
  Rocket,
  Brain,
  Headphones,
} from "lucide-react";
import educationImage from '../assets/images/homeimg.jpg';

const features = [
  {
    title: "Japan-backed Excellence",
    description: "Partnered with MHI TECH, a venture under KTC Holdings Japan.",
    icon: Award,
  },
  {
    title: "Complete Implementation",
    description: "Lab setup, curriculum, teacher training and ongoing support.",
    icon: Wrench,
  },
  {
    title: "Pan-India Presence",
    description: "240+ schools across 54+ cities trust our programs.",
    icon: Globe2,
  },
  {
    title: "Future-Ready Skills",
    description: "NEP 2020 aligned curriculum for problem-solving and innovation.",
    icon: Lightbulb,
  },
];

const programs = [
  {
    title: "STEM",
    description: "Science, Technology, Engineering & Mathematics",
    icon: Square,
    color: "blue",
  },
  {
    title: "Robotics",
    description: "Build, Program & Control Robots",
    icon: Cpu,
    color: "orange",
  },
  {
    title: "Drone Tech",
    description: "Aerial Technology & UAV Systems",
    icon: Wind,
    color: "blue",
  },
  {
    title: "Electronics",
    description: "Circuit Design & Microcontrollers",
    icon: Zap,
    color: "orange",
  },
  {
    title: "Coding",
    description: "Programming & Software Development",
    icon: Code2,
    color: "blue",
  },
  {
    title: "Space Tech",
    description: "Space Science & Technology",
    icon: Rocket,
    color: "orange",
  },
  {
    title: "Artificial Intelligence",
    description: "Machine Learning & Neural Networks",
    icon: Brain,
    color: "blue",
  },
  {
    title: "AR & VR",
    description: "Augmented & Virtual Reality",
    icon: Headphones,
    color: "orange",
  },
];

const Programs = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isFeatureVisible, setIsFeatureVisible] = useState(false);
  const sectionRef = useRef(null);
  const featureSectionRef = useRef(null);

  // For Programs Section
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
        threshold: 0.15,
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

  // For Features Section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsFeatureVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (featureSectionRef.current) {
      observer.observe(featureSectionRef.current);
    }

    return () => {
      if (featureSectionRef.current) {
        observer.unobserve(featureSectionRef.current);
      }
    };
  }, []);

  return (
    <>
      {/* PROGRAMS SECTION */}
      <section
        ref={sectionRef}
        className="p-common xl-screen-padding p-top p-bottom relative w-full bg-white overflow-hidden"
      >
        <div className="mx-auto">
          {/* HEADER */}
          <div className={`text-center transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="text-small uppercase tracking-[1.5px] text-[#ff7818] font-semibold mb-3">
              What We Teach
            </p>

            <h2 className="text-[#202238] text-[22px] md:text-[24px] lg:text-[28px] font-bold leading-tight">
              8 Modern STEM Programs
            </h2>

            <p className="mx-auto mt-3 max-w-[500px] text-body leading-[1.5] text-[#7a88a4]">
              From robotics to AI, our programs develop 21st-century skills
              through hands-on, project-based learning.
            </p>
          </div>

          {/* PROGRAM CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[13px] mt-8">
            {programs.map((program, index) => {
              const Icon = program.icon;
              const isOrange = program.color === "orange";

              return (
                <div
                  key={index}
                  className={`
                    rounded-[16px]
                    px-[20px]
                    py-[20px]
                    flex
                    flex-col
                    gap-[18px]
                    shadow-[0_2px_5px_rgba(0,0,0,0.12)]
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:shadow-[0_7px_15px_rgba(0,0,0,0.15)]
                    ${isOrange
                      ? "bg-[#ff7818] text-white"
                      : "bg-[#203f73] text-white"
                    }
                    transition-all duration-700 ease-out
                    ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
                  `}
                  style={{ transitionDelay: `${index * 0.08}s` }}
                >
                  <div>
                    <Icon
                      size={32}
                      strokeWidth={1.5}
                      className="text-white"
                    />
                  </div>

                  <h3 className="text-[18px] md:text-[20px] lg:text-[20px] font-semibold leading-[1.2]">
                    {program.title}
                  </h3>

                  <p className="text-[15px] md:text-[16px] lg:text-[15px] leading-[1.4] text-white/90">
                    {program.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section
        ref={featureSectionRef}
        className="p-common xl-screen-padding p-top p-bottom relative w-full bg-white overflow-hidden"
      >
        <div className="mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-stretch">
            
            {/* IMAGE */}
            <div className={`w-full h-full transition-all duration-700 ease-out ${isFeatureVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
              <img
                src={educationImage}
                alt="Students learning robotics"
                className="w-full h-full object-cover rounded-[9px]"
              />
            </div>

            <div className="w-full flex flex-col justify-center">
              {/* HEADER */}
              <div className={`mb-5 transition-all duration-700 ease-out ${isFeatureVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                <p className="text-small uppercase tracking-[1.4px] text-[#ff7818] font-semibold text-left">
                  Why STEMx
                </p>
              </div>

              <h2 className={`text-[#202238] text-[22px] md:text-[24px] lg:text-[28px] font-bold leading-[1.05] transition-all duration-700 ease-out ${isFeatureVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '0.1s' }}>
                Education Reimagined
                <br />
                <span className="text-[#ff7818]">
                  for Tomorrow
                </span>
              </h2>

              <p className={`text-[#71809c] text-body leading-[1.55] mt-4 transition-all duration-700 ease-out ${isFeatureVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '0.2s' }}>
                STEMx brings Japanese educational excellence to Indian
                classrooms, combining cutting-edge technology with thoughtful
                pedagogy to develop the next generation of innovators.
              </p>

              {/* FEATURES */}
              <div className="mt-4 space-y-[6px]">
                {features.map((feature, index) => {
                  const Icon = feature.icon;

                  return (
                    <div
                      key={index}
                      className={`
                        w-full
                        min-h-[50px]
                        bg-[#f7f9fc]
                        border border-[#e4e9f1]
                        rounded-[15px]
                        px-[12px]
                        py-[12px]
                        flex
                        items-center
                        gap-[12px]
                        transition-all duration-500 ease-out
                        ${isFeatureVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
                      `}
                      style={{ transitionDelay: `${index * 0.1 + 0.3}s` }}
                    >
                      <div className="
                        w-[35px]
                        h-[35px]
                        shrink-0
                        bg-[#ff7818]
                        flex
                        items-center
                        justify-center
                        rounded-[10px]
                      ">
                        <Icon
                          size={20}
                          strokeWidth={1.8}
                          className="text-white"
                        />
                      </div>

                      <div>
                        <h3 className="text-[#202238] text-body font-semibold leading-none">
                          {feature.title}
                        </h3>

                        <p className="text-[#8490a6] text-small leading-[1.3] mt-[5px]">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Programs;