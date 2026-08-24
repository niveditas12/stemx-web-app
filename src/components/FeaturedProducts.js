import React, { useState, useEffect, useRef } from "react";
import { SlidersHorizontal, ChevronDown, MessageCircle, X } from "lucide-react";

import product1 from "../assets/images/product12.jpg";
import product2 from "../assets/images/product14.jpg";
import product3 from "../assets/images/product23.jpg";
import product4 from "../assets/images/product24.jpg";
import product5 from "../assets/images/product5.jpg";
import product6 from "../assets/images/product19.jpg";
import product7 from "../assets/images/product21.jpg";
import product8 from "../assets/images/product20.jpg";
import product9 from "../assets/images/product18.jpg";
import product10 from "../assets/images/product6.jpg";
import product11 from "../assets/images/product1.jpg";
import product12 from "../assets/images/product9.jpg";
import product13 from "../assets/images/product8.jpg";
import product14 from "../assets/images/product10.jpg";
import product15 from "../assets/images/product15.jpg";
import product16 from "../assets/images/product11.jpg";
import product17 from "../assets/images/product22.jpg";
import product18 from "../assets/images/product16.jpg";
import product19 from "../assets/images/product3.jpg";
import product20 from "../assets/images/product4.jpg";
import product21 from "../assets/images/product7.jpg";
import product22 from "../assets/images/product13.jpg";
import product23 from "../assets/images/product17.jpg";

const allProducts = [
  {
    image: product1,
    badge: "Bestseller",
    grades: "Grades 1 - 2",
    title: "STEMx Playmex Kit",
    description: "Robotics & Simple mechanism kit",
    price: "₹12,999",
    gradeRange: [1, 2],
  },
  {
    image: product2,
    grades: "Grades 1 - 5",
    title: "STEMx Electronics Kit For Juniors",
    description: "Electronics building blocks kit",
    price: "₹8,900",
    gradeRange: [1, 5],
  },
  {
    image: product3,
    badge: "Popular",
    grades: "Grades 3 - 5",
    title: "STEMx PlayDynamics Kit",
    description: "Robotics and Advanced mechanism kit",
    price: "₹15,999",
    gradeRange: [3, 5],
  },
  {
    image: product4,
    grades: "Grades 6 - 10",
    title: "STEMx Electronics Kit For Seniors",
    description: "Raw electronics blocks with science integration",
    price: "₹9,600",
    gradeRange: [6, 10],
  },
  {
    image: product5,
    badge: "New",
    grades: "Grades 6 - 10",
    title: "STEMx PEECEE AI Kit",
    description: "Kit for exploring AI features at school level",
    price: "₹19,999",
    gradeRange: [6, 10],
  },
  {
    image: product6,
    grades: "Grades 8 - 12",
    title: "STEMx Zing Humanoid",
    description: "Humanoid robot, GUI & Python coding",
    price: "₹78,000",
    gradeRange: [8, 12],
  },
  {
    image: product7,
    grades: "Grades 8 - 12",
    title: "STEMx Hexapod",
    description: "Spider bot for R&D, GUI & Python coding",
    price: "₹84,000",
    gradeRange: [8, 12],
  },
  {
    image: product8,
    grades: "Grades 8 - 12",
    title: "STEMx Robotic Arm",
    description: "Robotic arm for R&D & coding",
    price: "₹54,000",
    gradeRange: [8, 12],
  },
  {
    image: product9,
    grades: "Grades 5 - 12",
    title: "5.5 Feet Humanoid Robot",
    description: "Co-teacher & receptionist humanoid",
    price: "₹6,80,000",
    gradeRange: [5, 12],
  },
  {
    image: product10,
    grades: "Grades 8 – 12",
    title: "STEMx Dog Robot",
    description: "Quadruped for R&D & industrial applications",
    price: "₹7,80,000",
    gradeRange: [8, 12],
  },
  {
    image: product11,
    grades: "Grades 5 – 12",
    title: "STEMx Doom Planetarium",
    description: "Dome planetarium for space curriculum",
    price: "₹6,30,000",
    gradeRange: [5, 12],
  },
  {
    image: product12,
    grades: "Grades 1 – 4",
    title: "3D Pen",
    description: "Shapes come alive with 3D designing",
    price: "₹6,500",
    gradeRange: [1, 4],
  },
  {
    image: product13,
    grades: "Grades 3 – 12",
    title: "Aeromodelling Kit",
    description: "Build and fly aeroplanes & rockets with wood",
    price: "₹2,200",
    gradeRange: [3, 12],
  },
  {
    image: product14,
    grades: "Grades 6 - 12",
    title: "Arduino Kit",
    description: "Core open source electronics & IoT kit",
    price: "₹11,200",
    gradeRange: [6, 12],
  },
  {
    image: product15,
    grades: "Grades 5 – 12",
    title: "3D Printing Kit",
    description: "Think, Design and 3D Print any product",
    price: "₹54,000",
    gradeRange: [5, 12],
  },
  {
    image: product16,
    grades: "Grades 5 – 12",
    title: "Drone Tool Kit",
    description: "Build, code, test and fly drones",
    price: "₹12,400",
    gradeRange: [5, 12],
  },
  {
    image: product17,
    grades: "Grades 6 – 12",
    title: "Safety Tools",
    description: "Safety essentials for tinkering & research",
    price: "₹5,200",
    gradeRange: [6, 12],
  },
  {
    image: product18,
    grades: "Grades 6 – 12",
    title: "Soldering Station",
    description: "Troubleshooting, soldering & research made easy",
    price: "₹3,200",
    gradeRange: [6, 12],
  },
  {
    image: product19,
    grades: "Grades 3 – 12",
    title: "Clay Pottery Wheel",
    description: "Create beautiful pottery hands-on",
    price: "₹46,500",
    gradeRange: [3, 12],
  },
  {
    image: product20,
    grades: "Grades 5 – 12",
    title: "Telescope",
    description: "Explore the universe with a high-quality telescope",
    price: "₹12,800",
    gradeRange: [5, 12],
  },
  {
    image: product21,
    grades: "Grades 1 – 12",
    title: "LEGO Wall (4x6 ft)",
    description: "Creative LEGO building and showcase space",
    price: "₹30,000",
    gradeRange: [1, 12],
  },
  {
    image: product22,
    grades: "Grades 8 – 12",
    title: "Mini Lathe Machine",
    description: "Precision crafting and engineering projects",
    price: "₹39,800",
    gradeRange: [8, 12],
  },
  {
    image: product23,
    grades: "Grades 8 – 12",
    title: "Laser Cutter",
    description: "Cut and engrave with advanced laser technology",
    price: "₹42,000",
    gradeRange: [8, 12],
  },
];

const gradeFilters = [
  "All Grades",
  "Grades 1 - 2",
  "Grades 1 - 4",
  "Grades 1 - 5",
  "Grades 3 - 5",
  "Grades 3 - 12",
  "Grades 5 - 12",
  "Grades 6 - 10",
  "Grades 6 - 12",
  "Grades 8 - 12",
];

const FeaturedProducts = () => {
  const [selectedGrade, setSelectedGrade] = useState("All Grades");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isCtaVisible, setIsCtaVisible] = useState(false);
  const sectionRef = useRef(null);
  const ctaSectionRef = useRef(null);

  // For Products Section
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

  const filteredProducts = selectedGrade === "All Grades"
    ? allProducts
    : allProducts.filter((product) => product.grades === selectedGrade);

  return (
    <>
      <section 
        id="featured-products" 
        ref={sectionRef}
        className="p-common xl-screen-padding p-top p-bottom pt-header relative w-full bg-[#f7f9fc] scroll-mt-20 overflow-hidden"
      >
        <div className="">

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            {/* LEFT CONTENT - Left se aayega */}
            <div className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
              <p className="text-small uppercase tracking-[1.5px] text-[#ff7818] font-semibold mb-3">
                Our Catalogue
              </p>

              <h2 className="text-[#202238] text-[22px] md:text-[24px] lg:text-[28px] font-bold leading-tight">
                Featured Products
              </h2>

              <p className="mx-auto mt-3 text-body leading-[1.5] text-[#7a88a4]">
                {filteredProducts.length} premium STEM education products — all orderable via WhatsApp
              </p>
            </div>

            {/* RIGHT CONTENT (Filter) - Right se aayega */}
            <div className={`flex items-center gap-3 relative transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`} style={{ transitionDelay: '0.1s' }}>
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="
                  h-[32px]
                  px-[14px]
                  rounded-full
                  border border-[#e1e6ee]
                  bg-white
                  flex items-center
                  gap-2
                  text-small
                  text-[#64728c]
                  whitespace-nowrap
                  hover:border-[#ff7818]
                  hover:text-[#ff7818]
                  transition-colors
                "
              >
                <SlidersHorizontal size={11} />
                {selectedGrade === "All Grades" ? "Filter by Grade" : selectedGrade}
                <ChevronDown size={11} className={`transition-transform ${isFilterOpen ? 'rotate-180' : ''}`} />
              </button>
              {selectedGrade !== "All Grades" && (
                <button
                  onClick={() => setSelectedGrade("All Grades")}
                  className="
                    h-[32px]
                    px-[12px]
                    rounded-full
                    border border-[#ff7818]
                    bg-[#fff5ed]
                    flex items-center
                    gap-1
                    text-small
                    text-[#ff7818]
                    whitespace-nowrap
                    hover:bg-[#ff7818]
                    hover:text-white
                    transition-colors
                  "
                >
                  <X size={12} />
                  Clear
                </button>
              )}
              {isFilterOpen && (
                <div
                  className="
                    absolute
                    top-[40px]
                    right-0
                    z-50
                    bg-white
                    border border-[#e1e6ee]
                    rounded-[12px]
                    shadow-lg
                    py-2
                    min-w-[180px]
                    max-h-[300px]
                    overflow-y-auto
                  "
                >
                  {gradeFilters.map((grade) => (
                    <button
                      key={grade}
                      onClick={() => {
                        setSelectedGrade(grade);
                        setIsFilterOpen(false);
                      }}
                      className={`
                        w-full
                        text-left
                        px-4
                        py-2
                        text-[13px]
                        hover:bg-[#f5f7fa]
                        transition-colors
                        ${selectedGrade === grade ? 'bg-[#fff5ed] text-[#ff7818] font-semibold' : 'text-[#64728c]'}
                      `}
                    >
                      {grade}
                    </button>
                  ))}
                </div>
              )}

            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-[#7a88a4] text-body">No products found for this grade range.</p>
              <button
                onClick={() => setSelectedGrade("All Grades")}
                className="mt-4 text-[#ff7818] font-semibold hover:underline"
              >
                View all products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[28px]">

              {filteredProducts.map((product, index) => (
                <div
                  key={index}
                  className={`
                    bg-white
                    border border-[#e3e8ef]
                    rounded-[20px]
                    overflow-hidden
                    transition-all
                    duration-200
                    hover:-translate-y-1
                    hover:shadow-[0_6px_18px_rgba(0,0,0,0.08)]
                    flex
                    flex-col
                    min-h-[380px]
                    transition-all duration-500 ease-out
                    ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
                  `}
                  style={{ transitionDelay: `${index * 0.05}s` }}
                >
                  <div className="relative w-full h-[200px] overflow-hidden">

                    <img
                      src={product.image}
                      alt={product.title}
                      className="
                        w-full
                        h-full
                        object-cover
                        block
                      "
                    />
                    {product.badge && (
                      <span
                        className="
                          absolute
                          top-[7px]
                          left-[7px]
                          bg-[#ff7818]
                          text-white
                          text-small
                          font-semibold
                          px-[7px]
                          py-[3px]
                          rounded-full
                        "
                      >
                        {product.badge}
                      </span>
                    )}

                  </div>
                  <div className="px-[14px] pt-[12px] pb-[14px] flex flex-col flex-1">

                    <p className="text-small text-[#7c879b] flex items-center gap-1 mb-[6px]">
                      <span className="text-[#61708b]">♧</span>
                      {product.grades}
                    </p>
                    <h3 className="
                      text-[#202b42]
                      text-body
                      font-bold
                      leading-[1.3]
                      min-h-[30px]
                    ">
                      {product.title}
                    </h3>
                    <p className="
                      text-[#8792a5]
                      text-small
                      leading-[1.4]
                      mt-[4px]
                      min-h-[26px]
                    ">
                      {product.description}
                    </p>

                    <div className="border-t border-[#edf0f4] mt-[12px] pt-[12px] flex items-center justify-between mt-auto">
                      <span className="
                        text-[#17396c]
                        text-[16px]
                        md:text-[18px]
                        font-bold
                      ">
                        {product.price}
                      </span>
                      <button
                        className="
                          flex
                          items-center
                          gap-[4px]
                          bg-[#ff7818]
                          hover:bg-[#e96d11]
                          text-white
                          text-small
                          font-semibold
                          px-[12px]
                          py-[7px]
                          rounded-full
                          transition-colors
                        "
                      >
                        <MessageCircle size={10} />
                        Buy on WhatsApp
                      </button>

                    </div>

                  </div>
                </div>
              ))}

            </div>
          )}

        </div>
      </section>

      {/* CTA SECTION */}
      <section 
        ref={ctaSectionRef}
        className="p-common p-bottom xl-screen-padding relative w-full bg-[#f7f9fc] overflow-hidden"
      >
        <div className="">
          <div
            className={`
              w-full
              bg-[#214477]
              rounded-[14px]
              px-[26px]
              sm:px-[30px]
              lg:px-[27px]
              py-[28px]
              sm:py-[30px]
              flex
              flex-col
              sm:flex-row
              items-start
              sm:items-center
              justify-between
              gap-6
              transition-all duration-700 ease-out
              ${isCtaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
            `}
          >
            <div>
              <h2 className="text-white text-[22px] md:text-[24px] lg:text-[28px] font-bold leading-tight">
                Need help choosing the right kit?
              </h2>

              <p className="text-white/80 text-body leading-[1.5] mt-[8px] max-w-[600px]">
                Our STEM experts are available on WhatsApp to help you pick the perfect
                products for your school lab, grade, and budget.
              </p>
            </div>

            <button
              className="
                shrink-0
                flex
                items-center
                justify-center
                gap-[8px]
                bg-[#ff7818]
                hover:bg-[#e96d11]
                text-white
                text-btn
                font-semibold
                px-[21px]
                py-[11px]
                rounded-full
                transition-all
                duration-200
                hover:-translate-y-[1px]
                hover:shadow-lg
              "
            >
              <MessageCircle size={14} strokeWidth={1.8} />
              Chat on WhatsApp
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default FeaturedProducts;