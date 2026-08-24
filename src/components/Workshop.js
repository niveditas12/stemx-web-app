import React, { useEffect, useRef, useState } from "react";
import {
  Plane,
  Rocket,
  Circle,
  Headphones,
  Printer,
  Bot,
  Users,
  GraduationCap,
  BookOpen,
  ClipboardList,
} from "lucide-react";

const workshops = [
  {
    title: "Drone Workshops",
    icon: Plane,
    description:
      "Engage in hands-on learning with drones and explore their applications in various fields.",
  },
  {
    title: "Space & Astronomy Workshops",
    icon: Rocket,
    description:
      "Discover the wonders of the universe through interactive sessions and hands-on activities.",
  },
  {
    title: "Doom Planetarium Show",
    icon: Circle,
    description:
      "Experience the universe like never before with our planetarium show and stunning visuals.",
  },
  {
    title: "AR/VR Workshops",
    icon: Headphones,
    description:
      "Dive into Augmented and Virtual Reality with hands-on projects and experiences.",
  },
  {
    title: "3D Printing Workshops",
    icon: Printer,
    description:
      "Learn the fundamentals of 3D printing and create your own designs from concept to print.",
  },
  {
    title: "Mini Robotics Challenges",
    icon: Bot,
    description:
      "Participate in exciting robotics challenges that encourage teamwork and creativity.",
  },
];

const supportPrograms = [
  {
    title: "Students Training Programs",
    icon: Users,
    description:
      "We provide training to students on the latest technologies through various interesting methodologies, by which students are able to lead real-life problems.",
  },
  {
    title: "Teachers Training Programs",
    icon: GraduationCap,
    description:
      "We train school teachers to integrate learning and innovation in regular classroom sessions. Our programs have helped teachers to make their class more interesting and informative.",
  },
  {
    title: "Project Support by Industry Experts",
    icon: BookOpen,
    description:
      "Regular technical sessions are provided to students and teachers for exposure to improved methodologies, industry experts visit schools to connect education to industry.",
  },
  {
    title: "Assistance, Assessment & Support",
    icon: ClipboardList,
    description:
      "Our dedicated team supports in the lab execution. We also help schools by using our data-driven process to easily review and document their progress periodically.",
  },
];

const WorkshopCard = ({ item, index, isVisible }) => {
  const Icon = item.icon;

  return (
    <div 
      className={`
        rounded-[12px] border border-[#e6eaf2] bg-white px-4 py-3.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_6px_18px_rgba(0,0,0,0.07)]
        transition-all duration-500 ease-out
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
      `}
      style={{ transitionDelay: `${index * 0.06}s` }}
    >
      <div className="mb-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#fff3e9] text-[#ff7418]">
        <Icon size={14} strokeWidth={2} />
      </div>

      <h3 className="text-body font-semibold leading-[1.25] text-[#17223b]">
        {item.title}
      </h3>

      <p className="text-[#73819a] text-[15px] md:text-[16px] lg:text-[15px] leading-[1.5] mt-[8px]">
        {item.description}
      </p>
    </div>
  );
};

const SupportCard = ({ item, index, isVisible }) => {
  const Icon = item.icon;

  return (
    <div 
      className={`
        rounded-[12px] border border-[#e5eaf3] bg-[#f8faff] px-4 py-3.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_6px_18px_rgba(0,0,0,0.07)]
        transition-all duration-500 ease-out
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
      `}
      style={{ transitionDelay: `${index * 0.08 + 0.2}s` }}
    >
      <div className="mb-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#fff3e9] text-[#ff7418]">
        <Icon size={14} strokeWidth={2} />
      </div>

      <h3 className="text-body font-semibold leading-[1.25] text-[#17223b]">
        {item.title}
      </h3>

      <p className="text-[#73819a] text-[15px] md:text-[16px] lg:text-[15px] leading-[1.5] mt-[8px]">
        {item.description}
      </p>
    </div>
  );
};

const Workshop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isSupportVisible, setIsSupportVisible] = useState(false);
  const sectionRef = useRef(null);
  const supportSectionRef = useRef(null);

  // For Workshop Section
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

  // For Support Section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsSupportVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (supportSectionRef.current) {
      observer.observe(supportSectionRef.current);
    }

    return () => {
      if (supportSectionRef.current) {
        observer.unobserve(supportSectionRef.current);
      }
    };
  }, []);

  return (
    <section className="w-full bg-[#f5f7fb] overflow-hidden">
      {/* WORKSHOP SECTION */}
      <div ref={sectionRef} className="p-common p-top p-bottom pt-header xl-screen-padding">
        <div>
          {/* HEADER */}
          <div className={`mb-6 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="text-small uppercase tracking-[1.5px] text-[#ff7818] font-semibold mb-3">
              Part B
            </div>

            <h2 className="text-[#202238] text-[22px] md:text-[24px] lg:text-[28px] font-bold leading-tight">
              Short-term Workshops & Camps
            </h2>

            <p className="mx-auto mt-3 text-body leading-[1.5] text-[#7a88a4]">
              STEMx short term Workshops & Camps at schools — Grade 1 to 12
            </p>
          </div>

          {/* WORKSHOP CARDS */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {workshops.map((item, index) => (
              <WorkshopCard key={item.title} item={item} index={index} isVisible={isVisible} />
            ))}
          </div>
        </div>
      </div>

      {/* SUPPORT SECTION */}
      <div ref={supportSectionRef} className="bg-white p-common xl-screen-padding p-bottom">
        <div>
          {/* HEADER */}
          <div className={`mb-8 text-center p-common p-top pt-header transition-all duration-700 ease-out ${isSupportVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="mb-1 text-small font-semibold uppercase tracking-[0.15em] text-[#ff7418]">
              After Setup
            </div>

            <h2 className="text-[22px] md:text-[24px] lg:text-[28px] font-bold leading-[1.15] text-[#17223b]">
              Comprehensive Training & Support
            </h2>

            <p className="mx-auto mt-2 max-w-[600px] text-body leading-[1.6] text-slate-400">
              We don't just set up labs — we stay committed to your success
              with ongoing training, expert visits and assessments.
            </p>
          </div>

          {/* SUPPORT CARDS */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {supportPrograms.map((item, index) => (
              <SupportCard key={item.title} item={item} index={index} isVisible={isSupportVisible} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Workshop;