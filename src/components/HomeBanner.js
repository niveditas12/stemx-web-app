import React from "react";
import { Play, Award } from "lucide-react";
import heroImage from '../assets/images/homebanner1.jfif';

const HomeBanner = ({ onRequestDemo }) => {
  const openWatchDemo = () => {
    window.open(
      "https://www.youtube.com/watch?v=oG4c-76EF-I",
      "_blank"
    );
  };

  return (
    <section className="p-common xl-screen-padding pt-header p-bottom relative w-full min-h-screen-header bg-[#ff7818] overflow-hidden">
      <div className="absolute right-[4px] top-0 h-[28px] w-[3px] bg-white/30 rounded-full">
        <div className="w-full h-[14px] bg-[#102650] rounded-full" />
      </div>

      <div className="mx-auto min-h-screen-header flex flex-col pt-[40px]">   
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-[55px] items-center">

          {/* LEFT CONTENT - Left se aayega */}
          <div className="text-white animate-left">
            <div className="inline-flex items-center bg-[#102650] rounded-full px-[13px] py-[5px] mb-4">
              <span className="text-small tracking-[1px] font-medium">
                Made in Japan, for India
              </span>
            </div>
            <h1 className="text-[28px] md:text-[36px] lg:text-[42px] xl:text-[48px] leading-[1.12] font-bold tracking-[-1px]">
              Transform Schools into
              <br />
              <span className="text-[#102650]">
                Innovation Hubs
              </span>
            </h1>
            <p className="mt-4 text-body leading-[1.6] text-white/95">
              World-class robotics, AI, and STEM curriculum backed by Japanese
              education leaders. Trusted by 240+ schools and 1.2L+ students
              across India.
            </p>

            <div className="flex items-start gap-[28px] mt-5">
              <div>
                <h3 className="text-[#102650] text-[26px] md:text-[26px] lg:text-[30px] font-bold">
                  240+
                </h3>
                <p className="text-small mt-[3px]">
                  Schools
                </p>
              </div>

              <div>
                <h3 className="text-[#102650] text-[26px] md:text-[26px] lg:text-[30px] font-bold">
                  1.2L+
                </h3>
                <p className="text-small mt-[3px]">
                  Students
                </p>
              </div>

              <div>
                <h3 className="text-[#102650] text-[26px] md:text-[26px] lg:text-[30px] font-bold">
                  40+
                </h3>
                <p className="text-small mt-[3px]">
                  Cities
                </p>
              </div>
            </div>

            <div className="flex items-center gap-[9px] mt-7">
              <button 
                onClick={onRequestDemo}
                className="px-[20px] py-[10px] rounded-[14px] bg-[#1b3a6b] text-white text-btn font-medium hover:bg-[#0b1c3e] transition-all"
              >
                Request Demo
              </button>

              <button 
                onClick={openWatchDemo}
                className="px-[18px] py-[10px] rounded-[14px] border-[1.5px] border-[#102650] text-[#102650] text-btn font-medium flex items-center gap-[7px] hover:bg-[#102650] hover:text-white transition-all"
              >
                <Play size={11} fill="currentColor" />
                Watch Demo
              </button>
            </div>
          </div>

          {/* RIGHT CONTENT - Right se aayega */}
          <div className="relative flex justify-center lg:justify-end animate-right">
            <div className="relative w-full max-w-[440px]">
              <div className="overflow-hidden rounded-[10px] shadow-[0_18px_35px_rgba(0,0,0,0.18)]">
                <img
                  src={heroImage}
                  alt="Students learning robotics"
                  className="w-full h-[350px] md:h-[350px] lg:h-[350px] object-cover"
                />
              </div>

              <div className="absolute -bottom-[10px] -left-[10px] md:-left-[12px] bg-white rounded-[12px] px-[15px] py-[11px] shadow-[0_8px_20px_rgba(0,0,0,0.18)] min-w-[115px]">
                <div className="flex items-center gap-[5px]">
                  <Award size={13} className="text-[#ff7818]" />
                  <span className="text-[#102650] text-small font-bold">
                    STEM.org Certified
                  </span>
                </div>
                <p className="text-[10px] md:text-[10px] text-gray-400 mt-[4px]">
                  USA Accredited Program
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HomeBanner;