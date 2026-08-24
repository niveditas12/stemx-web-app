import React from "react";
import { CalendarDays, Compass, Play } from "lucide-react";

const scrollToIRL = () => {
  const element = document.getElementById('irl-section');
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
};

const RobotBanner = ({ onRequestDemo }) => {
  const openWatchVideo = () => {
    window.open(
      "https://www.youtube.com/watch?v=Lki1oJOklXY",
      "_blank"
    );
  };

  return (
    <section className="p-common xl-screen-padding pt-header p-bottom relative w-full min-h-screen-header bg-[#0f2044] overflow-hidden">
      <div className="absolute right-[4px] top-0 h-[28px] w-[3px] bg-white/30 rounded-full">
        <div className="w-full h-[14px] bg-[#102650] rounded-full" />
      </div>
      
      <div className="mx-auto min-h-screen-header flex flex-col pt-[40px]">
        <div className="w-full">

          {/* LEFT CONTENT - Left se aayega */}
          <div className="text-white animate-left">

            <div className="inline-flex items-center bg-[#f47c20] rounded-full px-[13px] py-[5px] mb-4">
              <span className="text-small tracking-[1px] font-medium">
                ROBOTICS & AI COMPETITIONS
              </span>
            </div>
            <h1 className="
              text-white
              text-[28px]
              md:text-[36px]
              lg:text-[42px]
              xl:text-[48px]
              font-bold
              leading-[1.12]
            ">
              Unleash Innovation through
              <br />
              <span className="text-[#ff7818]">
                Robotics & AI Competitions
              </span>
            </h1>

            <p className="
              text-white/80
              text-body
              leading-[1.65]
              mt-[12px]
              max-w-[800px]
            ">
              Join India's premier robotics and AI competitions to showcase your skills, learn
              from experts, and compete with the best young minds across the country.
            </p>

            <p className="text-white/40 text-small mt-[10px]">
              *For Schools & Channel Partners only
            </p>

            <div className="flex flex-wrap items-center gap-[15px] mt-[18px]">

              <button
                onClick={scrollToIRL}
                className="
                   flex
                  items-center
                  justify-center
                  gap-[7px]
                  bg-[#ff7818]
                  hover:bg-[#e96d11]
                  text-white
                  text-btn
                  font-semibold
                  px-[19px]
                  py-[9px]
                  rounded-[7px]
                  transition-all
                  duration-200
                  hover:-translate-y-[1px]
                "
              >
                <CalendarDays size={12} />
                Explore IRL
              </button>

              <button
                onClick={openWatchVideo}
                className="
                  flex
                  items-center
                  justify-center
                  gap-[7px]
                  border
                  border-white
                  text-white
                  hover:bg-white
                  hover:text-[#102650]
                  text-btn
                  font-semibold
                  px-[20px]
                  py-[8px]
                  rounded-[7px]
                  transition-all
                  duration-200
                "
              >
                <Play size={11} />
                Watch Video
              </button>

            </div>

            {/* STATS - Right se aayenge */}
            <div className="flex flex-wrap items-start gap-[35px] sm:gap-[50px] mt-[30px] animate-right">

              <div>
                <p className="text-[#ff7818] text-[26px] md:text-[26px] lg:text-[30px] font-bold">
                  6
                </p>
                <p className="text-white/75 text-small mt-[3px]">
                  Seasons
                </p>
              </div>

              <div>
                <p className="text-[#ff7818] text-[26px] md:text-[26px] lg:text-[30px] font-bold">
                  10k+
                </p>
                <p className="text-white/75 text-small mt-[3px]">
                 Participants
                </p>
              </div>

              <div>
                <p className="text-[#ff7818] text-[26px] md:text-[26px] lg:text-[30px] font-bold">
                  15+
                </p>
                <p className="text-white/75 text-small mt-[3px]">
                 Cities
                </p>
              </div>

              <div>
                <p className="text-[#ff7818] text-[26px] md:text-[26px] lg:text-[30px] font-bold">
              2.5k+
                </p>
                <p className="text-white/75 text-small mt-[3px]">
                  Robots Built
                </p>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default RobotBanner;