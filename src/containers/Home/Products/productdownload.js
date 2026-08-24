import React, { useState, useEffect, useRef } from "react";
import {
  Download,
  FileText,
  HardDrive,
} from "lucide-react";

import productd1 from '../../../assets/images/productd2.jpg';
import productd2 from '../../../assets/images/productd6.jpg';
import productd3 from '../../../assets/images/productd3.jpg';
import productd4 from '../../../assets/images/productd7.jpg';
import productd5 from '../../../assets/images/productd4.jpg';
import productd6 from '../../../assets/images/productd5.jpg';
import productd7 from '../../../assets/images/productd8.jpg';
import productd8 from '../../../assets/images/productd1.jpg';

const ProductDownload = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [isVisible, setIsVisible] = useState(false);
  const [isCardVisible, setIsCardVisible] = useState(false);
  const [isCtaVisible, setIsCtaVisible] = useState(false);
  
  const sectionRef = useRef(null);
  const cardSectionRef = useRef(null);
  const ctaSectionRef = useRef(null);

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

  // For CTA Section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsCtaVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (ctaSectionRef.current) {
      observer.observe(ctaSectionRef.current);
    }

    return () => {
      if (ctaSectionRef.current) {
        observer.unobserve(ctaSectionRef.current);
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

  const filters = [
    "All",
    "Robotics",
    "3D Design",
    "Electronics & Coding",
    "Mechanics",
    "Electronics",
    "Drones",
  ];

  const products = [
    {
      name: "Crawle",
      category: "Robotics",
      subtitle: "Crawling Robotics Kit",
      image: productd1,
      pages: "12 pages",
      size: "3.2 MB",
    },
    {
      name: "Firepen 3D",
      category: "3D Design",
      subtitle: "3D Printing Pen Kit",
      image: productd2,
      pages: "8 pages",
      size: "2.1 MB",
    },
    {
      name: "Klaw",
      category: "Robotics",
      subtitle: "Robot Claw & Gripper",
      image: productd3,
      pages: "10 pages",
      size: "2.8 MB",
    },
    {
      name: "PeeCee Compute Kit",
      category: "Electronics & Coding",
      subtitle: "Microcontroller & Coding Kit",
      image: productd4,
      pages: "16 pages",
      size: "4.5 MB",
    },
    {
      name: "Play Dynamex",
      category: "Mechanics",
      subtitle: "Dynamic Mechanics Kit",
      image: productd5,
      pages: "14 pages",
      size: "3.8 MB",
    },
    {
      name: "Play Tronix",
      category: "Electronics",
      subtitle: "Electronics Exploration Kit",
      image: productd6,
      pages: "11 pages",
      size: "2.6 MB",
    },
    {
      name: "Play Trons",
      category: "Electronics",
      subtitle: "Advanced Electronics Kit",
      image: productd7,
      pages: "13 pages",
      size: "3.4 MB",
    },
    {
      name: "Zing",
      category: "Drones",
      subtitle: "Drone & Flight Kit",
      image: productd8,
      pages: "9 pages",
      size: "2.3 MB",
    },
  ];

  const filteredProducts =
    activeFilter === "All"
      ? products
      : products.filter((product) => product.category === activeFilter);

  const handleDownload = (product) => {
    console.log(`Downloading ${product.name}`);
  };

  const handleDownloadAll = () => {
    console.log("Downloading all brochures");
  };

  return (
    <div className="App overflow-hidden">
      {/* TOP SECTION */}
      <section ref={sectionRef} className="p-common xl-screen-padding pt-header p-bottom bg-[#11254d]">
        <div className="mx-auto pb-10 flex flex-col md:flex-row min-h-[94px] items-center justify-between gap-6 md:gap-8">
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
                Product Resources
              </span>
            </div>

            <h1 className="text-[24px] md:text-[36px] lg:text-[42px] xl:text-[48px] font-bold leading-[1.12] text-white">
              Product Downloads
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

      {/* FILTER SECTION */}
      <div className="xl-screen-padding p-common bg-[#f8fafc]">
        <div className="mx-auto flex flex-col sm:flex-row items-center gap-[8px] px-4 sm:px-5 py-[12px] md:py-[14px] flex-wrap">
          <span className="text-[10px] md:text-[12px] font-semibold uppercase tracking-wide text-[#8a96a8]">
            Filter By
          </span>

          <div className="flex flex-wrap gap-[6px] md:gap-[8px] justify-center sm:justify-start">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full border px-[12px] sm:px-[13px] md:px-[16px] py-[5px] sm:py-[6px] md:py-[8px] text-[9px] sm:text-[10px] md:text-[12px] font-medium transition-all ${
                  activeFilter === filter
                    ? "border-[#ff761b] bg-[#ff761b] text-white"
                    : "border-[#dce3ed] bg-white text-[#65738b] hover:border-[#ff761b] hover:text-[#ff761b]"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* PRODUCT CARDS - NICHE SE UPAR AAYENGE */}
      <section ref={cardSectionRef} className="xl-screen-padding bg-white p-common p-bottom">
        <div className="mx-auto py-[32px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px] sm:gap-[20px]">
            {filteredProducts.map((product, index) => (
              <div
                key={product.name}
                className={`
                  group overflow-hidden rounded-[12px] border border-[#e1e6ed] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] 
                  transition-all duration-300 hover:-translate-y-[3px] hover:shadow-lg
                  transition-all duration-600 ease-out
                  ${isCardVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}
                `}
                style={{ transitionDelay: `${(index % 4) * 0.1}s` }}
              >
                <div className="relative h-[160px] sm:h-[140px] w-full overflow-hidden bg-[#eef2f6]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.05]"
                  />

                  <span className="absolute left-[8px] top-[8px] rounded-[4px] bg-[#101f3f] px-[8px] sm:px-[10px] py-[4px] sm:py-[5px] text-[9px] sm:text-[10px] md:text-[11px] font-medium text-white">
                    {product.category}
                  </span>
                </div>

                <div className="px-[12px] sm:px-[14px] pb-[14px] pt-[12px]">
                  <h3 className="text-[14px] sm:text-[15px] md:text-[17px] font-bold text-[#17213a]">
                    {product.name}
                  </h3>

                  <p className="mt-[4px] text-[11px] sm:text-[12px] md:text-[13px] text-[#8490a4]">
                    {product.subtitle}
                  </p>

                  <div className="mt-[10px] sm:mt-[12px] flex flex-wrap items-center gap-[8px] sm:gap-[12px] text-[9px] sm:text-[10px] md:text-[11px] text-[#718099]">
                    <span className="flex items-center gap-[3px] sm:gap-[4px]">
                      <FileText size={11} className="sm:w-3 sm:h-3" />
                      {product.pages}
                    </span>

                    <span className="flex items-center gap-[3px] sm:gap-[4px]">
                      <HardDrive size={11} className="sm:w-3 sm:h-3" />
                      {product.size}
                    </span>

                    <span className="flex items-center gap-[3px] sm:gap-[4px]">
                      <FileText size={11} className="sm:w-3 sm:h-3" />
                      PDF
                    </span>
                  </div>

                  <button
                    onClick={() => handleDownload(product)}
                    className="mt-[12px] sm:mt-[14px] flex h-[32px] sm:h-[34px] w-full items-center justify-center gap-[5px] sm:gap-[6px] rounded-[6px] bg-[#ff761b] text-[10px] sm:text-[11px] md:text-[12px] font-medium text-white transition-colors hover:bg-[#ed6810]"
                  >
                    <Download size={13} className="sm:w-[14px] sm:h-[14px]" />
                    Download Brochure
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* BOTTOM CTA - NICHE SE UPAR AAYEGA */}
          <div 
            ref={ctaSectionRef}
            className={`
              mt-[30px] flex flex-col sm:flex-row min-h-[80px] items-center justify-between rounded-[10px] bg-[#11254d] px-[20px] sm:px-[28px] py-[18px] gap-[15px]
              transition-all duration-700 ease-out
              ${isCtaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}
            `}
          >
            <div className="text-center sm:text-left">
              <h3 className="text-[15px] sm:text-[16px] md:text-[18px] font-bold text-white">
                Download All Brochures
              </h3>

              <p className="mt-[4px] text-[11px] sm:text-[12px] md:text-[13px] text-[#cbd4e3]">
                Get the complete STEMx product catalogue in a single ZIP file.
              </p>
            </div>

            <button
              onClick={handleDownloadAll}
              className="flex h-[34px] sm:h-[38px] items-center gap-[6px] sm:gap-[8px] rounded-[6px] bg-[#ff761b] px-[16px] sm:px-[20px] text-[11px] sm:text-[12px] md:text-[13px] font-medium text-white transition-colors hover:bg-[#ed6810] whitespace-nowrap"
            >
              <Download size={14} className="sm:w-[15px] sm:h-[15px]" />
              Download All (ZIP)
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDownload;