import React, { useEffect, useRef, useState } from "react";

const recognitions = [
  {
    title: "STEM.org",
    subtitle: "USA Accredited",
  },
  {
    title: "LEGO Education",
    subtitle: "Partner",
  },
  {
    title: "Microsoft",
    subtitle: "EdTech Partner",
  },
  {
    title: "Skill India",
    subtitle: "Certified",
  },
  {
    title: "WRO",
    subtitle: "Competition Partner",
  },
  {
    title: "MIT",
    subtitle: "University Exposure",
  },
];

const schools = [
  "Delhi Public School",
  "Ryan International",
  "Kendriya Vidyalaya",
  "DAV Public School",
  "Podar International",
  "Narayana Schools",
  "Orchids International",
  "Euro School",
];

const governmentPartners = [
  "Government of Karnataka",
  "Government of Andhra Pradesh",
  "Government of Telangana",
];

const Achievements = () => {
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
      className="p-common xl-screen-padding p-top p-bottom relative w-full bg-[#f7f9fc] overflow-hidden"
    >
      <div className="mx-auto">

        {/* HEADER */}
        <div className={`text-center transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-small uppercase tracking-[1.5px] text-[#ff7818] font-semibold">
            Recognition
          </p>

          <h2 className="text-[#202238] text-[22px] md:text-[24px] lg:text-[28px] font-bold mt-[5px]">
            Our Achievements & Recognition
          </h2>
        </div>

        {/* RECOGNITION CARDS */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-[12px] mt-7">
          {recognitions.map((item, index) => (
            <div
              key={index}
              className={`
                h-[75px]
                bg-white
                border border-[#e3e8f0]
                rounded-[8px]
                flex
                flex-col
                items-center
                justify-center
                text-center
                transition-all duration-500 ease-out
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
              `}
              style={{ transitionDelay: `${index * 0.06}s` }}
            >
              <h3 className="text-[#243d6c] text-body font-semibold">
                {item.title}
              </h3>

              <p className="text-[#8995aa] text-[12px] mt-[4px]">
                {item.subtitle}
              </p>
            </div>
          ))}
        </div>

        {/* BOTTOM CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1.05fr_1fr] gap-[13px] mt-8">

          {/* Schools Card */}
          <div
            className={`
              bg-white
              border border-[#e3e8f0]
              rounded-[9px]
              p-[25px]
              min-h-[145px]
              transition-all duration-700 ease-out
              ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
            `}
            style={{ transitionDelay: '0.2s' }}
          >
            <h3 className="text-[#202238] text-body font-semibold">
              Schools Who Trust Us
            </h3>

            <div className="grid grid-cols-2 gap-[10px] mt-[15px]">
              {schools.map((school, index) => (
                <div
                  key={index}
                  className="
                    bg-[#f5f7fa]
                    border border-[#e7ebf1]
                    rounded-[12px]
                    flex
                    items-center
                    justify-center
                    text-center
                    px-[12px]
                    py-[10px]
                    text-small
                    text-[#71809c]
                    whitespace-nowrap
                  "
                >
                  {school}
                </div>
              ))}
            </div>

            <p className="text-[#ff7818] text-[14px] md:text-[14px] mt-[7px]">
              ...and 232+ more
            </p>
          </div>

          {/* Government Partners Card */}
          <div
            className={`
              bg-white
              border border-[#e3e8f0]
              rounded-[9px]
              p-[12px]
              min-h-[145px]
              transition-all duration-700 ease-out
              ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
            `}
            style={{ transitionDelay: '0.3s' }}
          >
            <h3 className="text-[#202238] text-body font-semibold">
              Government Partners
            </h3>

            <div className="space-y-[6px] mt-[10px]">
              {governmentPartners.map((partner, index) => (
                <div
                  key={index}
                  className="
                    bg-[#f5f7fa]
                    border border-[#e7ebf1]
                    flex
                    items-center
                    p-[15px]
                    rounded-[12px]
                    gap-2
                    text-small
                    text-[#71809c]
                    whitespace-nowrap
                  "
                >
                  <div className="
                    w-[30px]
                    h-[30px]
                    rounded-full
                    bg-[#203f73]
                    flex
                    items-center
                    justify-center
                  ">
                    <span className="text-white text-[14px] font-bold">
                      G
                    </span>
                  </div>

                  <span className="text-[#4d5970] text-body text-[8px] md:text-[9px]">
                    {partner}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Global Reach Card */}
          <div
            className={`
              bg-[#ff7818]
              rounded-[12px]
              p-[13px]
              h-[145px]
              text-white
              flex
              flex-col
              transition-all duration-700 ease-out
              ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
            `}
            style={{ transitionDelay: '0.4s' }}
          >
            <p className="text-[12px] uppercase tracking-[0.7px] text-white/80">
              Global Reach
            </p>

            <h3 className="text-body font-semibold mt-[8px]">
              Students Compete Globally
            </h3>

            <p className="text-small leading-[1.5] text-white/90 mt-[7px]">
              STEM students represent India at the World Robot Olympiad
              and international STEM competitions.
            </p>

            <button className="text-small font-medium mt-auto text-left text-[#203f73]">
              View competitions →
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Achievements;