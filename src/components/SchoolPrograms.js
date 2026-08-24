import React, { useEffect, useRef, useState } from "react";
import {
  Bot,
  BrainCircuit,
  FlaskConical,
  PenTool,
  Palette,
  LifeBuoy,
} from "lucide-react";

import program1 from "../assets/images/program10.jpg";
import program2 from "../assets/images/program11.jpg";
import program3 from "../assets/images/program5.jpg";
import program4 from "../assets/images/program9.jpg";
import program5 from "../assets/images/program4.jpg";
import program6 from "../assets/images/program8.jpg";
import program7 from "../assets/images/program1.jpg";
import program8 from "../assets/images/program2.jpg";

const programs = [
  {
    title: "Robotics Program",
    icon: Bot,
    color: "#173d73",
    grade: "Grade 1 - 12",
    image: program1,
    description:
      "Young children get hands-on experience with Controllers, Axies, Motors, Wires and other robotics equipment to understand different aspects of Robotics through our dedicated lab setup in school.",
    tag: "Controllers, Axles, Motors, Wires and other robotics equipment",
  },
  {
    title: "Artificial Intelligence Program",
    icon: BrainCircuit,
    color: "#ff7418",
    grade: "Grade 1 - 12",
    image: program2,
    description:
      "Students learn cutting-edge AI technologies including Voice Recognition, Object Detection, Machine Learning and more through our state-of-the-art AI lab setup in school.",
    tag: "Voice Recognition, Object Detection, Machine Learning and more",
  },
  {
    title: "STEM Program",
    icon: FlaskConical,
    color: "#129d91",
    grade: "Grade 1 - 12",
    image: program3,
    description:
      "Learners get exposed to various tech subjects – Robotics, AI, 3D Printing, Space, Electronics, VR Classroom, Drone Tech, Space program and more through STEM lab set up in school.",
    tag: "AI, 3D Printing, Space, Electronics, VR Classroom, Drone Tech",
  },
  {
    title: "Atal Tinkering Lab",
    icon: PenTool,
    color: "#173d73",
    grade: "Grade 6 - 12",
    image: program4,
    description:
      "One Stop Solution for ATL Setup. End to end execution of Atal Tinkering Labs with various STEM-DIY Kits, Products & Methodologies. Tranche 1, 2, 3 & 4 available.",
    tag: "STEM-DIY Kits, Products & Methodologies. Tranche 1, 2, 3 & 4 available.",
  },
  {
    title: "Maker Space & Design Lab",
    icon: Palette,
    color: "#ff7418",
    grade: "Grade 1 - 12",
    image: program5,
    description:
      "Purely for IB & IGCSE Schools. World class Maker Space lab & Design lab with 3D Printing, Drone tech, Electronics, AI, Robotics Film making, VR Classroom, Space program, Pottery making, Wood carving and more.",
    tag: "3D Printing, Drone tech, Electronics, AI, Robotics, VR Classroom, Space program",
  },
  {
    title: "Assistance, Assessment & Support",
    icon: LifeBuoy,
    color: "#129d91",
    grade: "Grade 1 - 12",
    image: program6,
    description:
      "Our dedicated team supports in the lab execution. We also help schools by using our data-driven process to easily review and document their progress periodically.",
    tag: "Data-driven process to review and document progress periodically.",
  },
  {
    title: "Atal Tinkering Lab",
    icon: PenTool,
    color: "#173d73",
    grade: "Grade 6 - 12",
    image: program7,
    description:
      "One Stop Solution for ATL Setup. End to end execution of Atal Tinkering Labs with various STEM-DIY Kits, Products & Methodologies. Tranche 1, 2, 3 & 4 available.",
    tag: "STEM-DIY Kits, Products & Methodologies. Tranche 1, 2, 3 & 4 available.",
  },
  {
    title: "Atal Tinkering Lab",
    icon: PenTool,
    color: "#173d73",
    grade: "Grade 6 - 12",
    image: program8,
    description:
      "One Stop Solution for ATL Setup. End to end execution of Atal Tinkering Labs with various STEM-DIY Kits, Products & Methodologies. Tranche 1, 2, 3 & 4 available.",
    tag: "STEM-DIY Kits, Products & Methodologies. Tranche 1, 2, 3 & 4 available.",
  },
];

const ProgramCard = ({ program, index, isVisible }) => {
  const Icon = program.icon;

  return (
    <article 
      className={`
        group overflow-hidden rounded-[15px] border border-slate-200 bg-white shadow-[0_1px_5px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_6px_18px_rgba(0,0,0,0.07)]
        transition-all duration-700 ease-out
        ${isVisible ? 'opacity-100' : 'opacity-0'}
      `}
      style={{ transitionDelay: `${index * 0.08}s` }}
    >
      <div
        className="flex h-[40px] items-center justify-between px-4 text-white"
        style={{ backgroundColor: program.color }}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <Icon size={16} strokeWidth={2.4} />
          <h3 className="truncate text-body font-semibold tracking-tight">
            {program.title}
          </h3>
        </div>

        <span className="shrink-0 rounded-full border border-white/40 bg-white/10 px-3.5 py-1 text-small font-medium">
          {program.grade}
        </span>
      </div>

      <div className="flex h-[160px]">
        {/* LEFT CONTENT - Text - Left se aayega */}
        <div 
          className={`
            flex min-w-0 flex-1 flex-col px-4 py-3.5
            transition-all duration-700 ease-out
            ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}
          `}
          style={{ transitionDelay: `${index * 0.08 + 0.05}s` }}
        >
          <div className="mb-2 text-small font-medium uppercase tracking-wide text-slate-400">
            Integrated Curriculum Programme
          </div>

          <p className="line-clamp-4 text-small leading-[1.55] text-slate-600">
            {program.description}
          </p>

          <div className="mt-auto">
            <div className="inline-block max-w-full rounded-full bg-[#fff2e7] px-3 py-1.5">
              <p className="truncate text-small font-medium text-[#ef7425]">
                {program.tag}
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT CONTENT - Image - Right se aayega */}
        <div 
          className={`
            relative h-full w-[120px] shrink-0 overflow-hidden
            transition-all duration-700 ease-out
            ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}
          `}
          style={{ transitionDelay: `${index * 0.08 + 0.1}s` }}
        >
          <img
            src={program.image}
            alt={program.title}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-black/5" />
        </div>
      </div>
    </article>
  );
};

const SchoolPrograms = () => {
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
      className="p-common xl-screen-padding p-top p-bottom pt-header relative w-full bg-[#f5f7fb] overflow-hidden"
    >
      <div>
        {/* HEADER */}
        <header className={`mb-10 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="text-small uppercase tracking-[1.5px] text-[#ff7818] font-semibold mb-3">
            Part A
          </div>

          <h2 className="text-[#202238] text-[22px] md:text-[24px] lg:text-[28px] font-bold leading-tight">
            Our Complete School Services
          </h2>

          <p className="mx-auto mt-3 text-body leading-[1.5] text-[#7a88a4]">
            STEMx Integrated programmes as part of school curriculum
          </p>
        </header>

        {/* PROGRAM CARDS */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {programs.map((program, index) => (
            <ProgramCard 
              key={program.title} 
              program={program} 
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SchoolPrograms;