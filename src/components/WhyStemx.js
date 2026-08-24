import React, { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";

const deliverables = [
  "AI & Robotics Labs",
  "STEM Lab",
  "Maker Space Labs",
  "Atal Tinkering Labs",
  "Japanese Exchange Program",
  "STEMx Impact Program",
];

const benefits = [
  "Hands-on learning",
  "Critical thinking skills",
  "Future-ready capabilities",
  "Global exposure",
  "Competition opportunities",
];

const reasons = [
  "NEP 2020 aligned curriculum",
  "Partnership with Japanese education leader KTC Holdings",
  "240+ schools trust us across India",
  "STEM.org USA accredited programs",
  "Complete lab setup and training",
];

const WhyStemx = () => {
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
      className="p-common xl-screen-padding p-top p-bottom pt-header relative w-full bg-[#10254d] overflow-hidden"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14">
        
        {/* LEFT CONTENT - Left se aayega */}
        <div className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
          <p className="mb-3 text-small font-semibold uppercase tracking-[0.16em] text-[#ff7a18]">
            Why STEMx?
          </p>

          <h2 className="max-w-[440px] text-[#ffff] text-[28px] md:text-[36px] lg:text-[42px] xl:text-[48px] font-bold leading-[1.12] tracking-[-0.5px]">
            Transform Your{" "}
            <span className="text-[#ff7418]">School's Future</span>
          </h2>

          <p className="mt-4 max-w-[490px] text-body leading-[1.65] text-[#d0d8e8]">
            World-class STEM education powered by international partnerships
            and proven expertise. Join India's fastest-growing STEM network.
          </p>

          <div className="mt-6">
            <h3 className="mb-3 text-body font-semibold text-white">
              Why Choose STEMx?
            </h3>

            <div className="space-y-2.5">
              {reasons.map((reason, index) => (
                <div
                  key={reason}
                  className={`
                    flex items-center gap-2.5 text-small text-[#d4dceb]
                    transition-all duration-500 ease-out
                    ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}
                  `}
                  style={{ transitionDelay: `${index * 0.06 + 0.15}s` }}
                >
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#ff7418]">
                    <Check size={9} strokeWidth={3} className="text-white" />
                  </span>
                  <span>{reason}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            className={`
              mt-8
              rounded-[6px]
              bg-[#ff7418]
              px-6
              py-3
              text-btn
              font-semibold
              text-white
              transition
              hover:bg-[#ff852f]
              hover:shadow-[0_5px_20px_rgba(255,116,24,0.25)]
              transition-all duration-700 ease-out
              ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}
            `}
            style={{ transitionDelay: '0.3s' }}
          >
            Join 240+ Leading Schools
          </button>
        </div>

        {/* RIGHT CONTENT - Right se aayega */}
        <div className={`grid grid-cols-2 gap-4 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`} style={{ transitionDelay: '0.1s' }}>
          
          {/* What We Deliver Card */}
          <div 
            className={`
              min-h-[170px] rounded-[12px] bg-[#214477] p-4
              transition-all duration-500 ease-out
              ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
            `}
            style={{ transitionDelay: '0.2s' }}
          >
            <h3 className="text-body font-bold text-white">
              What We Deliver
            </h3>

            <ul className="mt-3 space-y-2.5">
              {deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-1.5 text-small leading-[1.3] text-[#d6deed]"
                >
                  <span className="mt-[2px] text-[#ff7418]">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Student Benefits Card */}
          <div 
            className={`
              min-h-[170px] rounded-[12px] bg-white p-4
              transition-all duration-500 ease-out
              ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
            `}
            style={{ transitionDelay: '0.28s' }}
          >
            <h3 className="text-body font-bold text-[#17223b]">
              Student Benefits
            </h3>

            <ul className="mt-3 space-y-2.5">
              {benefits.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-1.5 text-small leading-[1.3] text-[#7c8ba6]"
                >
                  <span className="mt-[2px] text-[#0d9c91]">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 240+ Schools Card */}
          <div 
            className={`
              flex h-[80px] flex-col items-center justify-center rounded-[12px] bg-[#ff7418] text-center
              transition-all duration-500 ease-out
              ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
            `}
            style={{ transitionDelay: '0.36s' }}
          >
            <div className="text-[32px] font-bold leading-none text-white">
              240+
            </div>
            <div className="mt-1 text-small text-white">
              Schools Nationwide
            </div>
          </div>

          {/* 7+ Cities Card */}
          <div 
            className={`
              flex h-[80px] flex-col items-center justify-center rounded-[12px] bg-[#109d92] text-center
              transition-all duration-500 ease-out
              ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
            `}
            style={{ transitionDelay: '0.44s' }}
          >
            <div className="text-[32px] font-bold leading-none text-white">
              7+
            </div>
            <div className="mt-1 text-small text-white">
              Cities Across India
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyStemx;