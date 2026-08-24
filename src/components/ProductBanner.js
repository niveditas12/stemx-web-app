import React from "react";
import { Play, Award, Star } from "lucide-react";
import heroImage from '../assets/images/productb2.jpg';

const stats = [
  {
    value: "1.2 Lakh+",
    label: "Happy Students",
    icon: Star,
  },
  {
    value: "240+",
    label: "Lab Setups",
    icon: Star,
  },
  {
    value: "4.8",
    label: "Average Rating",
    icon: Star,
  },
  {
    value: "24/7",
    label: "Support",
    icon: Star,
  },
];

const ProductBanner = ({ onShopNow }) => {
  return (
    <section className="p-common xl-screen-padding pt-header p-bottom relative w-full min-h-screen-header bg-[#1b3a6b] overflow-hidden">
      <div className="absolute right-[4px] top-0 h-[28px] w-[3px] bg-white/30 rounded-full">
        <div className="w-full h-[14px] bg-[#102650] rounded-full" />
      </div>

      <div className="mx-auto min-h-screen-header flex flex-col pt-[40px]">  
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-[55px] items-center">
          
          {/* LEFT CONTENT - Left se aayega */}
          <div className="text-white animate-left">
            <div className="inline-flex items-center bg-[#f47c20] rounded-full px-[13px] py-[5px] mb-4">
              <span className="text-small tracking-[1px] font-medium">
                Official STEMx Product Store
              </span>
            </div>

            <h1 className="text-[28px] md:text-[36px] lg:text-[42px] xl:text-[48px] leading-[1.12] font-bold tracking-[-1px]">
              Your One-Stop
              <br />
              <span className="text-[#f47c20]">
                School Supply Shop
              </span>
            </h1>

            <p className="mt-4 text-body leading-[1.6] text-white/95">
              Get everything you need for your academic success with our premium quality school supplies. From Robotics kits, 3d printers, electronics kits, drones, AR/VR headsets & electronics kits, we've got you covered!
            </p>
            <div className="flex flex-wrap items-center gap-[10px] mt-[18px]">
              <button
                onClick={onShopNow}
                className="
                  flex
                  items-center
                  justify-center
                  gap-2
                  bg-[#f47c20]
                  hover:bg-[#e87513]
                  text-white
                  text-[11px]
                  sm:text-[12px]
                  font-semibold
                  rounded-[14px]
                  transition-all
                  duration-200
                  hover:-translate-y-[1px]
                  px-[20px] py-[10px]
                "
              >
                Shop Now
              </button>

              <button
                className="
                  flex
                  items-center
                  justify-center
                  gap-2
                  border
                  border-[#ffff]
                  hover:bg-[#102650]
                  hover:text-white
                  text-[#ffff]
                  text-[11px]
                  sm:text-[12px]
                  font-semibold
                  rounded-[14px]
                  transition-all
                  duration-200
                  px-[20px] py-[10px]
                "
              >
                <Play size={11} fill="currentColor" />
                View Catalogue
              </button>

            </div>
          </div>

          {/* RIGHT CONTENT - Right se aayega */}
          <div className="w-full animate-right">
            <img
              src={heroImage}
              alt="Students learning robotics"
              className="
                w-full
                h-[190px]
                sm:h-[300px]
                md:h-[270px]
                lg:h-[300px]
                xl:h-[225px]
                object-cover
                rounded-[5px]
                block
              "
            />
          </div>

        </div>

        {/* STATS CARDS - Bina animation ke */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-[10px] mt-[40px] w-full">

          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div
                key={index}
                className="
                  bg-[#102650]
                  rounded-[15px]
                  min-h-[55px]
                  px-[16px]
                  py-[16px]
                  flex
                  items-center
                  gap-[10px]
                "
              >
                <div className="
                  w-[35px]
                  h-[35px]
                  shrink-0
                  rounded-[10px]
                  bg-[#ff7818]
                  flex
                  items-center
                  justify-center
                ">
                  <Icon
                    size={20}
                    strokeWidth={1.8}
                    className="text-white"
                  />
                </div>

                <div className="leading-none">

                  <p className="
                    text-white
                    text-[16px]
                    sm:text-[16px]
                    font-semibold
                  ">
                    {stat.value}
                  </p>

                  <p className="
                    text-white/70
                    text-[12px]
                    sm:text-[12px]
                    mt-[2px]
                  ">
                    {stat.label}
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

export default ProductBanner;