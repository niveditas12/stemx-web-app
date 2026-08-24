import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bot,
  FlaskConical,
  Wrench,
  Brain,
  Drone,
  Printer,
  Monitor,
  Languages,
} from "lucide-react";

import channel1 from '../assets/images/channel1.jpg';
import channel2 from '../assets/images/channel2.jpg';
import channel3 from '../assets/images/channel3.jpg';
import channel4 from '../assets/images/channel4.jpg';
import channel5 from '../assets/images/channel5.jpg';
import channel6 from '../assets/images/channel6.jpg';
import channel7 from '../assets/images/channel7.jpg';
import channel8 from '../assets/images/channel8.jpg';

const technologies = [
  {
    icon: Bot,
    title: "AI & Robotics",
  },
  {
    icon: FlaskConical,
    title: "STEM Lab",
  },
  {
    icon: Wrench,
    title: "Maker Space Labs",
  },
  {
    icon: Brain,
    title: "Atal Tinkering Labs",
  },
  {
    icon: Drone,
    title: "Drone Technology",
  },
  {
    icon: Printer,
    title: "3D Printing",
  },
  {
    icon: Monitor,
    title: "Coding & AI Platform",
  },
  {
    icon: Languages,
    title: "Japanese Language Program",
  },
];

const studioImages = [
  channel1,
  channel2,
  channel3,
  channel4,
  channel5,
  channel6,
  channel7,
  channel8,
];

const TechnologySection = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const [isStudioVisible, setIsStudioVisible] = useState(false);
  const sectionRef = useRef(null);
  const studioRef = useRef(null);

  // For Technology Section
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

  // For Studio Section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsStudioVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (studioRef.current) {
      observer.observe(studioRef.current);
    }

    return () => {
      if (studioRef.current) {
        observer.unobserve(studioRef.current);
      }
    };
  }, []);

  const handleViewProducts = () => {
    navigate('/products');
    setTimeout(() => {
      const element = document.getElementById('featured-products');
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }, 300);
  };

  return (
    <section className="w-full overflow-hidden">

      {/* TECHNOLOGY SECTION */}
      <div ref={sectionRef} className="relative xl-screen-padding bg-white p-common p-top p-bottom overflow-hidden">
        <div className="mx-auto flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

          {/* LEFT CONTENT - Left se aayega */}
          <div className={`w-full lg:max-w-[500px] transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <p className="mb-3 text-small font-semibold uppercase tracking-[1.5px] text-[#ff7518]">
              OUR PRODUCTS AND SERVICES
            </p>

            <h1 className="text-[22px] md:text-[24px] lg:text-[28px] font-bold leading-none text-[#20263a]">
              Technology-Driven, Future-Ready
              <br />
              Solutions
            </h1>

            <p className="mt-4 max-w-[470px] text-body leading-[1.7] text-gray-500">
              We are a technology-oriented company adapting to the latest developments in
              the fast-paced robotics field. Our R&D team works hard to keep the curriculum
              and labs updated.
            </p>

            <p className="mt-2 max-w-[470px] text-body leading-[1.7] text-gray-500">
              The curriculum for school is tailored to suit the requirements of CBSE, ICSE, IB,
              NCERT, Cambridge University and the Australian board of education.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button 
                onClick={handleViewProducts}
                className="rounded-md bg-orange-500 px-4 py-2 text-btn font-semibold text-white shadow-sm transition hover:bg-orange-600"
              >
                ⚙ View Our Products
              </button>

              <button className="rounded-md bg-[#102650] px-4 py-2 text-btn font-semibold text-white shadow-sm transition hover:bg-[#19366c]">
                ↗ Explore Our Services
              </button>
            </div>
          </div>

          {/* RIGHT CONTENT - Right se aayega */}
          <div className={`grid w-full grid-cols-2 gap-2.5 sm:grid-cols-4 lg:max-w-[500px] transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`} style={{ transitionDelay: '0.15s' }}>
            {technologies.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className={`
                    flex min-h-[120px] flex-col items-center justify-center rounded-xl border border-gray-100 bg-white p-2 shadow-[0_3px_15px_rgba(0,0,0,0.04)] transition duration-300 hover:-translate-y-1 hover:border-orange-100 hover:shadow-md
                    transition-all duration-500 ease-out
                    ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
                  `}
                  style={{ transitionDelay: `${index * 0.05 + 0.2}s` }}
                >
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-orange-50 text-orange-500">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>

                  <span className="max-w-[90px] text-center text-small font-medium leading-tight text-gray-700">
                    {item.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* STUDIO SECTION */}
      <div ref={studioRef} className="border-t-[3px] border-orange-500 bg-[#102650] p-common p-top p-bottom overflow-hidden">
        <div className="max-w-[1400px] mx-auto">

          <div className={`mb-8 text-center transition-all duration-700 ease-out ${isStudioVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="mb-3 text-small font-semibold uppercase tracking-[1.5px] text-[#ff7518]">
              SNEAK PEEK
            </p>

            <h1 className="text-[22px] md:text-[24px] lg:text-[28px] font-bold leading-none text-white">
              Inside STEMx Studios
            </h1>

            <p className="mt-2 text-body text-gray-300">
              State-of-the-art STEM learning environments built for tomorrow's
              innovators.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2.5 lg:gap-3">
            {studioImages.map((image, index) => (
              <div
                key={index}
                className={`
                  group relative aspect-[1.35/1] overflow-hidden rounded-xl
                  transition-all duration-500 ease-out
                  ${isStudioVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
                `}
                style={{ transitionDelay: `${index * 0.06 + 0.1}s` }}
              >
                <img
                  src={image}
                  alt={`STEMx Studio ${index + 1}`}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#102650]/40 to-transparent opacity-0 transition group-hover:opacity-100" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnologySection;