import React from "react";
import { GraduationCap } from "lucide-react";

const scrollToRequestDemo = () => {
  const element = document.getElementById('request-demo-section');
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
};

const OnlineProgramBanner = () => {
  const tags = [
    "Coding",
    "Virtual LEGO Robotics",
    "3D Design",
    "Artificial Intelligence",
    "Programming",
    "Virtual Electronics",
    "App Development",
    "Animation",
    "Storytelling",
    "Graphic Design",
    "Robotics with Hardware kit",
  ];

  const stats = [
    { value: "1000+", label: "Active Students" },
    { value: "24/7", label: "Support Available" },
    { value: "4.9", label: "Average Rating" },
    { value: "50+", label: "Courses" },
  ];

  return (
    <section className="relative w-full min-h-screen-header bg-[#0f2044] overflow-hidden p-common xl-screen-padding pt-header p-bottom">
      <div className="absolute right-[4px] top-0 h-[28px] w-[3px] bg-white/30 rounded-full">
        <div className="w-full h-[14px] bg-[#102650] rounded-full" />
      </div>

      <div className="mx-auto min-h-screen-header flex flex-col pt-[40px]">
        <div className="w-full grid grid-cols-1 lg:grid-cols-10 gap-8 lg:gap-12 items-center">
          
          {/* LEFT CONTENT - Left se aayega */}
          <div className="lg:col-span-7 text-white space-y-5 animate-left">

            <div className="inline-flex items-center bg-[#f47c20] rounded-full px-[13px] py-[5px]">
              <span className="text-small tracking-[1px] font-medium">
                LIVE 1-ON-1 SESSIONS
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
              Elevate Your Skills with
              <br />
              <span className="text-[#ff7818]">
                STEMx Live 1-on-1 Sessions
              </span>
            </h1>
            <p className="
              text-white/80
              text-body
              leading-[1.65]
              max-w-[800px]
            ">
              Fully hands-on, personalized 1-on-1 sessions designed to spark creativity and
              skills in Coding, Virtual LEGO Robotics, Robotics with Hardware kits, 3D
              Design, AI, Programming, App Development, Animation, Storytelling, Graphic
              Design and Virtual Electronics.
            </p>
            <div className="flex max-w-2xl flex-wrap gap-1.5">
              {tags.map((tag, index) => (
                <span
                  key={tag}
                  className={`rounded-full border px-2.5 py-1 text-small font-medium ${
                    index < 6
                      ? "border-orange-300/70 bg-white text-orange-500"
                      : "border-orange-300/50 bg-white text-orange-500"
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={scrollToRequestDemo} 
                className="rounded-lg bg-orange-500 px-5 py-2.5 text-btn font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-600"
              >
                ◉&nbsp; Enroll Now
              </button>

              <button className="rounded-lg border border-white/60 px-5 py-2.5 text-btn font-medium text-white transition hover:bg-white hover:text-[#102858]">
                ◉&nbsp; Learn More
              </button>
            </div>

          </div>

          {/* RIGHT CONTENT (Stats Cards) - Right se aayega */}
          <div className="lg:col-span-3 w-full flex items-center animate-right">
            <div className="w-full grid grid-cols-2 gap-2">

              <div className="flex h-[100px] w-[150px] flex-col items-center justify-center rounded-3xl bg-white text-center shadow-lg transition-all duration-200 hover:-translate-y-1 hover:shadow-xl">
                <span className="text-[24px] font-bold text-orange-500">
                  {stats[0].value}
                </span>
                <span className="mt-0 text-small text-gray-500">
                  {stats[0].label}
                </span>
              </div>

              <div className="flex h-[100px] w-[150px] flex-col items-center justify-center rounded-3xl bg-white text-center shadow-lg transition-all duration-200 hover:-translate-y-1 hover:shadow-xl">
                <span className="text-[24px] font-bold text-orange-500">
                  {stats[1].value}
                </span>
                <span className="mt-0 text-small text-gray-500">
                  {stats[1].label}
                </span>
              </div>

              <div className="flex h-[100px] w-[150px] flex-col items-center justify-center rounded-3xl bg-white text-center shadow-lg transition-all duration-200 hover:-translate-y-1 hover:shadow-xl">
                <span className="text-[24px] font-bold text-orange-500">
                  {stats[2].value}
                </span>
                <span className="mt-0 text-small text-gray-500">
                  {stats[2].label}
                </span>
              </div>

              <div className="flex h-[100px] w-[150px] flex-col items-center justify-center rounded-3xl bg-white text-center shadow-lg transition-all duration-200 hover:-translate-y-1 hover:shadow-xl">
                <span className="text-[24px] font-bold text-orange-500">
                  {stats[3].value}
                </span>
                <span className="mt-0 text-small text-gray-500">
                  {stats[3].label}
                </span>
              </div>

              <div className="col-span-2 flex min-h-[10px] items-center rounded-3xl bg-orange-500 px-5 py-2 text-white shadow-lg transition-all duration-200 hover:-translate-y-1 hover:shadow-xl">
                <div className="mr-3 flex h-6 w-8 items-center justify-center rounded-full border border-white/50 text-sm">
                  ✓
                </div>
                <div>
                  <p className="text-body font-bold">STEM.org Certified</p>
                  <p className="mt-0.5 text-small text-orange-100">
                    Internationally approved e-certification
                  </p>
                </div>
              </div>

              <div className="col-span-2 flex min-h-[46px] items-center justify-center rounded-3xl bg-white text-center shadow-lg transition-all duration-200 hover:-translate-y-1 hover:shadow-xl">
                <span className="flex items-center gap-2 text-small text-orange-500">
                  <GraduationCap size={16} className="text-orange-500" />
                  1 Teacher : 1 Student : 60 Minutes
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OnlineProgramBanner;