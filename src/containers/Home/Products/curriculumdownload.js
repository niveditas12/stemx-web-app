import React, { useState, useEffect, useRef } from "react";
import {
  Download,
  Eye,
  FileText,
  BookOpen,
  Cpu,
  HardDrive,
} from "lucide-react";

import curriculum1 from '../../../assets/images/Curriculum3.jpg';
import curriculum2 from '../../../assets/images/Curriculum2.jpg';
import curriculum3 from '../../../assets/images/Curriculum4.jpg';
import curriculum4 from '../../../assets/images/curriculum1.jpg';

const CurriculumDownload = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isCardVisible, setIsCardVisible] = useState(false);
  
  const sectionRef = useRef(null);
  const cardSectionRef = useRef(null);

  // For Top Section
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

  // For Cards Section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsCardVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (cardSectionRef.current) {
      observer.observe(cardSectionRef.current);
    }

    return () => {
      if (cardSectionRef.current) {
        observer.unobserve(cardSectionRef.current);
      }
    };
  }, []);

  const stats = [
    {
      value: "8",
      label: "Products",
    },
    {
      value: "Free",
      label: "All Downloads",
    },
    {
      value: "PDF",
      label: "Format",
    },
  ];

  const products = [
    {
      id: 1,
      name: "Curriculum for STEM Robotics and AI Programme",
      category: "Robotics & AI",
      featured: true,
      description: "Comprehensive K-12 curriculum covering robotics fundamentals, AI concepts, machine learning basics, and hands-on project-based learning. Aligned with NEP 2020 and STEM.org USA standards.",
      modules: "48 modules",
      size: "8.4 MB",
      tags: ["Robotics", "Artificial Intelligence", "Machine Learning", "NEP 2020"],
      grade: "Grade 1–12",
      pdf: "#",
      image: curriculum1,
    },
    {
      id: 2,
      name: "AR/VR Curriculum",
      category: "AR / VR",
      featured: false,
      description: "Augmented and Virtual Reality curriculum introducing students to immersive technology, spatial computing, and creative design using AR/VR tools and platforms.",
      modules: "24 modules",
      size: "5.1 MB",
      tags: ["Augmented Reality", "Virtual Reality", "Spatial Computing"],
      grade: "Grade 5–12",
      pdf: "#",
      image: curriculum2,
    },
    {
      id: 3,
      name: "Drone Curriculum",
      category: "DRONES",
      featured: false,
      description: "End-to-end drone education curriculum covering aerodynamics, flight mechanics, drone programming, and real-world applications for school students.",
      modules: "32 modules",
      size: "6.2 MB",
      tags: ["Drones", "Aerodynamics", "Programming", "Flight Mechanics"],
      grade: "Grade 4–12",
      pdf: "#",
      image: curriculum3,
    },
    {
      id: 4,
      name: "India-Japan Student Exchange Programme Curriculum",
      category: "EXCHANGE PROGRAMME",
      featured: false,
      description: "A unique bilateral curriculum designed for the India-Japan Student Exchange Programme in partnership with KTC Holdings, Japan. Builds global STEM literacy, cultural awareness, and collaborative problem-solving skills.",
      modules: "36 modules",
      size: "7.8 MB",
      tags: ["India-Japan", "KTC Holdings", "Global STEM", "Cultural Exchange"],
      grade: "Grade 6–12",
      pdf: "#",
      image: curriculum4,
    },
  ];

  const handleDownload = (product) => {
    console.log(`Downloading ${product.name}`);
  };

  const handleDownloadAll = () => {
    console.log("Downloading all brochures");
  };

  return (
    <div className="App overflow-hidden">
      {/* TOP SECTION */}
      <section ref={sectionRef} className="p-common xl-screen-padding pt-header p-bottom bg-[#11254d] px-[18px] py-[14px]">
        <div className="mx-auto pb-10 flex flex-col md:flex-row min-h-[94px] items-center justify-between gap-4 md:gap-8">
          <div 
            className={`
              flex-1 text-center md:text-left
              transition-all duration-700 ease-out
              ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}
            `}
          >
            <div className="inline-flex items-center bg-[#ff761b] rounded-full px-[13px] py-[5px] mb-4 mx-auto md:mx-0">
              <span className="text-[14px] text-white">♟</span>
              <span className="text-[14px] md:text-[13px] tracking-[1px] font-medium text-white">
                Educational Resources
              </span>
            </div>
            <h1 className="text-[24px] md:text-[36px] lg:text-[42px] xl:text-[48px] font-bold leading-[1.12] text-white">
              Curriculum Downloads
            </h1>

            <p className="mt-[16px] max-w-[700px] text-[14px] md:text-[16px] leading-[1.6] text-[#d4dceb] mx-auto md:mx-0">
              Download brochures for all STEMx products. Get detailed specs,
              curriculum alignment, and implementation guides for each kit.
            </p>
          </div>
          
          {/* STATS CARDS - Right se aayenge */}
          <div 
            className={`
              flex shrink-0 items-center gap-[10px] md:gap-[13px] flex-wrap justify-center w-full md:w-auto
              transition-all duration-700 ease-out
              ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}
            `}
            style={{ transitionDelay: '0.15s' }}
          >
            {stats.map((item, index) => (
              <div
                key={index}
                className={`
                  flex h-[80px] md:h-[100px] w-[100px] md:w-[150px] flex-col items-center justify-center rounded-[14px] bg-white
                  transition-all duration-500 ease-out
                  ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
                `}
                style={{ transitionDelay: `${index * 0.08 + 0.2}s` }}
              >
                <span className="text-[18px] md:text-[24px] font-bold leading-[18px] text-[#ff761b]">
                  {item.value}
                </span>
                <span className="mt-[6px] text-[10px] md:text-[12px] text-[#71809a]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CURRICULUM CARDS - Niche se upar aayenge */}
      <section ref={cardSectionRef} className="w-full bg-white p-common xl-screen-padding pt-header p-bottom">
        <div className="mx-auto space-y-[16px] sm:space-y-[20px]">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`
                flex flex-col sm:flex-row min-h-[220px] overflow-hidden rounded-[12px] border bg-white
                ${product.featured ? "border-[#ff761b] border-2" : "border-[#dfe5ed]"}
                transition-all duration-700 ease-out
                ${isCardVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
              `}
              style={{ transitionDelay: `${index * 0.12}s` }}
            >
              <div className="w-full sm:w-[200px] h-[160px] sm:h-auto shrink-0 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col px-[14px] sm:px-[24px] py-[14px] sm:py-[20px]">
                <div className="flex flex-wrap items-start justify-between gap-2 sm:gap-4">
                  <div className="flex flex-wrap items-center gap-[6px] sm:gap-[10px]">
                    <div className="flex h-[24px] sm:h-[32px] w-[24px] sm:w-[32px] items-center justify-center rounded-full bg-[#11254d]">
                      <Cpu size={13} className="sm:w-4 sm:h-4 text-[#ff761b]" />
                    </div>
                    <span className="text-[10px] sm:text-[13px] font-semibold uppercase tracking-[0.7px] text-[#ff761b]">
                      {product.category}
                    </span>
                    {product.featured && (
                      <span className="rounded-full bg-[#ff761b] px-[8px] sm:px-[12px] py-[2px] sm:py-[4px] text-[9px] sm:text-[12px] font-semibold text-white">
                        Featured
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-[8px] sm:gap-[14px] pt-[2px] text-[10px] sm:text-[13px] text-[#71809a]">
                    <span className="flex items-center gap-[2px] sm:gap-[4px]">
                      <BookOpen size={12} className="sm:w-4 sm:h-4" />
                      {product.modules}
                    </span>
                    <span className="flex items-center gap-[2px] sm:gap-[4px]">
                      <FileText size={12} className="sm:w-4 sm:h-4" />
                      {product.size}
                    </span>
                    <span className="flex items-center gap-[2px] sm:gap-[4px]">
                      <FileText size={12} className="sm:w-4 sm:h-4" />
                      PDF
                    </span>
                  </div>
                </div>
                <h2 className="mt-[8px] sm:mt-[12px] text-[15px] sm:text-[20px] font-bold leading-[20px] sm:leading-[26px] text-[#202438]">
                  {product.name}
                </h2>

                <p className="mt-[4px] sm:mt-[8px] max-w-[850px] text-[12px] sm:text-[14px] leading-[16px] sm:leading-[20px] text-[#7a879d]">
                  {product.description}
                </p>

                <div className="mt-[8px] sm:mt-[12px] flex flex-wrap items-center gap-[4px] sm:gap-[8px]">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#e1e6ee] bg-[#f8fafc] px-[8px] sm:px-[12px] py-[3px] sm:py-[5px] text-[9px] sm:text-[11px] text-[#3d4960]"
                    >
                      {tag}
                    </span>
                  ))}
                  <span className="flex items-center gap-[3px] sm:gap-[4px] rounded-full bg-[#17335f] px-[8px] sm:px-[12px] py-[3px] sm:py-[5px] text-[10px] sm:text-[13px] font-medium text-white">
                    <span className="text-[10px] sm:text-[12px]">●</span>
                    {product.grade}
                  </span>
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-[6px] sm:gap-[12px] pt-[10px] sm:pt-[14px]">
                  <button
                    type="button"
                    onClick={() => handleDownload(product)}
                    className="flex h-[30px] sm:h-[38px] items-center justify-center gap-[4px] sm:gap-[6px] rounded-[6px] bg-[#ff761b] px-[14px] sm:px-[28px] text-[11px] sm:text-[13px] font-medium text-white transition hover:bg-[#ed6810]"
                  >
                    <Download size={13} className="sm:w-4 sm:h-4" />
                    Download Curriculum
                  </button>
                  <button
                    type="button"
                    className="flex h-[30px] sm:h-[38px] items-center justify-center gap-[4px] sm:gap-[6px] rounded-[6px] border border-[#dfe5ed] bg-white px-[14px] sm:px-[28px] text-[11px] sm:text-[13px] font-medium text-[#273247] transition hover:border-[#ff761b] hover:text-[#ff761b]"
                  >
                    <Eye size={13} className="sm:w-4 sm:h-4" />
                    Preview
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default CurriculumDownload;