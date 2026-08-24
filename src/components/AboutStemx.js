import React, { useEffect, useRef, useState } from "react";
import {
  Building2,
  Network,
  Share2,
  Rocket,
  Globe2,
  Handshake,
  UserRound,
  TrendingUp,
  Layers3,
  Trophy,
} from "lucide-react";

const cards = [
  {
    icon: Rocket,
    title: "Early Innovators",
    description:
      "Pioneers in K-12 STEM education since 2016, introducing hands-on Robotics, Coding, and STEM concepts two years ago.",
  },
  {
    icon: Building2,
    title: "Physical Presence",
    description:
      "STEMx Studios operate in Bangalore with centers in Whitefield, Indiranagar, Pai Layout, Yeshwantpur, and an upcoming location in HSR Layout.",
  },
  {
    icon: Globe2,
    title: "Global Reach",
    description:
      "Our online STEM programs connect students worldwide, including India, Dubai, USA, Singapore, England, Nepal, South Africa, Canada, and Japan.",
  },
  {
    icon: Handshake,
    title: "School Partnerships",
    description:
      "Collaborated with 240+ international schools in Bangalore to offer in-school STEM programs.",
  },
  {
    icon: UserRound,
    title: "Experience & Impact",
    description:
      "With 7+ years of experience, STEMx founders make learning fun and impactful by bringing Robotics, Coding, 3D Printing, Electronics, and Drones to life.",
  },
];

const benefits = [
  {
    icon: TrendingUp,
    title: "Proven Business Model",
    description:
      "STEMx Studio offers channel partners an internationally accepted, recession-proof business model with low investment and high returns.",
  },
  {
    icon: Layers3,
    title: "Simple & Effective Framework",
    description:
      "Our business model includes easy-to-follow training modules and market activation tools designed for quick implementation.",
  },
  {
    icon: Handshake,
    title: "Mutual Success",
    description:
      "A partnership built on hard work, sincerity, and our expertise ensures long-term profitability for both parties.",
  },
];

const stats = [
  {
    number: "120,000+",
    label: "Happy Students",
  },
  {
    number: "1,000,000",
    label: "Sessions Completed",
  },
  {
    number: "120+",
    label: "Mentors",
  },
  {
    number: "240+",
    label: "Schools",
  },
];

const networkCards = [
  {
    title: "Master Centers",
    icon: Building2,
    items: [
      "Centers in Indiranagar & Whitefield",
      "Students from 8 Countries for online STEM program",
      "Strong presence in Bangalore, India",
    ],
  },
  {
    title: "Network",
    icon: Network,
    items: [
      "Hot Training & Sales team in Bangalore to support you",
      "Good network with schools community in Bangalore",
      "Good network with parents community in Bangalore",
    ],
  },
  {
    title: "Social Presence",
    icon: Share2,
    items: [
      "35,000+ followers on Instagram",
      "10,000+ followers on Facebook & 5,000+ on LinkedIn",
      "23,000+ YouTube subscribers & 5k+ daily website visitors",
    ],
  },
];

const countries = ["Japan", "India", "Singapore", "UAE", "USA", "Australia"];

const awards = [
  "Best EdTech Startup 2023",
  "Innovation in STEM Education",
  "Excellence in Teaching",
  "Outstanding Contribution to Education",
  "Best STEM Initiative",
  "Innovative Teaching Practices",
  "Leadership in Education",
];

const requirements = [
  {
    title: "Investment",
    basic:
      "An investment of 8 Lakhs is required to be made available for channel partner Fee, Robotic and Drone Kits and making the Centre Ready.",
    advanced:
      "An investment of 12 Lakhs is required to be made available for channel partner Fee, Robotic and Drone Kits and making the Centre Ready.",
  },
  {
    title: "Area Required",
    basic:
      "400 – 500 sq.ft Built-up Area, at a good location accessible and visible to customers, for housing the smart className setup.",
    advanced:
      "900 – 1000 sq.ft Built-up Area, at a good location accessible and visible to customers, for housing the smart className setup.",
  },
  {
    title: "Skills Required",
    basic:
      "An entrepreneurial mindset with the evidence of local market knowledge and Strong Marketing and Sales skills.",
    advanced:
      "An entrepreneurial mindset with the evidence of local market knowledge and Strong Marketing and Sales skills.",
  },
  {
    title: "Long Term Vision",
    basic:
      "A vision to create an impact in your society with our business and grow a long way in the network along with us.",
    advanced:
      "A vision to create an impact in your society with our business and grow a long way in the network along with us.",
  },
];

const partnerBenefits = [
  "Low Cost & High Return Business",
  "24*7 Brand Support",
  "Established brand",
  "100% Transparency",
  "Unlimited Growth Opportunity",
  "Quick ROI",
  "Staff Training and Support by Brand",
  "Help in Marketing",
];

const trainingDetails = [
  "Field Assistance Available For Channel Partner",
  "Channel Partner Training Programme",
  "Detailed Operating Manuals For Channel Partner",
  "Assistance From Head Office To Channel Partner",
  "Have Standard Channel Partner Agreement",
];

function CheckIcon() {
  return (
    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#ff7518] text-[9px] font-bold text-white">
      ✓
    </span>
  );
}

const AboutStemx = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isBenefitVisible, setIsBenefitVisible] = useState(false);
  const [isStatsVisible, setIsStatsVisible] = useState(false);
  const [isGlobalVisible, setIsGlobalVisible] = useState(false);
  const [isPartnerVisible, setIsPartnerVisible] = useState(false);
  
  const sectionRef = useRef(null);
  const benefitRef = useRef(null);
  const statsRef = useRef(null);
  const globalRef = useRef(null);
  const partnerRef = useRef(null);

  // For About Section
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

  // For Benefits Section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsBenefitVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (benefitRef.current) {
      observer.observe(benefitRef.current);
    }

    return () => {
      if (benefitRef.current) {
        observer.unobserve(benefitRef.current);
      }
    };
  }, []);

  // For Stats Section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsStatsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, []);

  // For Global Section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsGlobalVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (globalRef.current) {
      observer.observe(globalRef.current);
    }

    return () => {
      if (globalRef.current) {
        observer.unobserve(globalRef.current);
      }
    };
  }, []);

  // For Partner Section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsPartnerVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (partnerRef.current) {
      observer.observe(partnerRef.current);
    }

    return () => {
      if (partnerRef.current) {
        observer.unobserve(partnerRef.current);
      }
    };
  }, []);

  return (
    <>
      {/* ABOUT SECTION */}
      <section ref={sectionRef} className="p-common xl-screen-padding p-top p-bottom pt-header relative w-full bg-[#f7f9fc] overflow-hidden">
        <div className="mx-auto">
          <div className={`mb-8 grid grid-cols-1 gap-6 md:grid-cols-[1fr_300px] md:items-start transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div>
              <p className="text-small uppercase tracking-[1.5px] text-[#ff7818] font-semibold mb-3">
                About STEMx
              </p>
              <h2 className="text-[#202238] text-[22px] md:text-[24px] lg:text-[28px] font-bold leading-tight">
                Building the Future of STEM
                <br />
                Education Since 2016
              </h2>
            </div>
            <p className="mx-auto mt-3 text-body leading-[1.5] text-[#7a88a4]">
              From India's first robotics curriculum to a global presence,
              STEMx has consistently led innovation in school-level STEM
              education.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {cards.map((card, index) => {
              const Icon = card.icon;
              return (
                <div
                  key={index}
                  className={`
                    group min-h-[160px] rounded-xl border border-[#e4e8ef] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#ff7618]/30 hover:shadow-md
                    transition-all duration-500 ease-out
                    ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
                  `}
                  style={{ transitionDelay: `${index * 0.06 + 0.1}s` }}
                >
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-[#fff1e8] text-[#ff7618]">
                    <Icon size={20} strokeWidth={2} />
                  </div>
                  <h3 className="text-[18px] md:text-[20px] lg:text-[20px] font-semibold leading-[1.2]">
                    {card.title}
                  </h3>
                  <p className="text-[14px] md:text-[14px] lg:text-[14px] leading-[1.3] text-[#7b89a4] mt-[8px]">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section ref={benefitRef} className="p-common p-top p-bottom relative w-full bg-[#f7f9fc] overflow-hidden">
        <div className="mx-auto">
          <div className={`mb-8 text-center transition-all duration-700 ease-out ${isBenefitVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="text-small uppercase tracking-[1.5px] text-[#ff7818] font-semibold mb-3">
              Features & Benefits
            </p>
            <h2 className="text-[#202238] text-[22px] md:text-[24px] lg:text-[28px] font-bold leading-tight">
              Why Choose the STEMx Partner Program?
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={index}
                  className={`
                    min-h-[160px] rounded-xl border border-[#e7ebf2] bg-white p-[18px] transition-all duration-300 hover:-translate-y-1 hover:border-[#ff7618]/30 hover:shadow-md
                    transition-all duration-500 ease-out
                    ${isBenefitVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
                  `}
                  style={{ transitionDelay: `${index * 0.08 + 0.1}s` }}
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#fff2e9] text-[#ff7618]">
                    <Icon size={18} strokeWidth={2} />
                  </div>
                  <h3 className="text-[18px] md:text-[20px] lg:text-[20px] font-semibold leading-[1.2]">
                    {benefit.title}
                  </h3>
                  <p className="text-[15px] md:text-[16px] lg:text-[15px] leading-[1.4] text-[#7b89a4] mt-[8px]">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section ref={statsRef} className="p-common p-top p-bottom relative w-full bg-[#10244d] overflow-hidden">
        <div className="mx-auto">
          <div className={`mb-8 text-center transition-all duration-700 ease-out ${isStatsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="text-small uppercase tracking-[1.5px] text-[#ff7818] font-semibold mb-3">
              Why Choose Us?
            </p>
            <h2 className="text-white text-[22px] md:text-[24px] lg:text-[28px] font-bold leading-tight">
              The Numbers Speak for Themselves
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`
                  flex h-[85px] flex-col items-center justify-center rounded-xl bg-white px-3 shadow-sm
                  transition-all duration-500 ease-out
                  ${isStatsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
                `}
                style={{ transitionDelay: `${index * 0.08 + 0.1}s` }}
              >
                <div className="text-[24px] font-bold leading-none text-[#ff6b1a] sm:text-[26px]">
                  {stat.number}
                </div>
                <div className="mt-2 text-small font-medium text-[#444]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {networkCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className={`
                    min-h-[145px] rounded-xl bg-white p-4 sm:p-[15px] transition-all duration-300 hover:-translate-y-1 hover:shadow-md
                    transition-all duration-500 ease-out
                    ${isStatsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
                  `}
                  style={{ transitionDelay: `${index * 0.08 + 0.3}s` }}
                >
                  <div className="mb-3 flex items-center gap-2">
                    <div className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-md bg-[#ff7620]">
                      <Icon size={14} strokeWidth={2} className="text-white" />
                    </div>
                    <h3 className="text-body font-bold text-[#183461]">
                      {card.title}
                    </h3>
                  </div>

                  <ul className="space-y-[8px]">
                    {card.items.map((item) => (
                      <li
                        key={item}
                        className="relative pl-[10px] text-small leading-[1.35] text-[#36517d]"
                      >
                        <span className="absolute left-0 top-[4px] h-[4px] w-[4px] rounded-full bg-[#ff7620]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* GLOBAL SECTION */}
      <section ref={globalRef} className="p-common p-top p-bottom relative w-full bg-[#f7f9fc] overflow-hidden">
        <div className="mx-auto">
          <div className={`mb-8 text-center transition-all duration-700 ease-out ${isGlobalVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="text-small uppercase tracking-[1.5px] text-[#ff7818] font-semibold mb-3">
              Global Partnerships & Achievements
            </p>
            <h2 className="text-[#202238] text-[22px] md:text-[24px] lg:text-[28px] font-bold leading-tight">
              Worldwide Presence & Recognition
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className={`min-h-[296px] rounded-[12px] bg-[#10234c] px-[20px] py-[20px] text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg transition-all duration-700 ease-out ${isGlobalVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#ff751f] px-3 py-1">
                <Globe2 size={11} strokeWidth={2.5} />
                <span className="text-small font-semibold uppercase tracking-wide">
                  International Partnership
                </span>
              </div>

              <h3 className="text-[22px] md:text-[24px] lg:text-[28px] font-semibold leading-[1.4]">
                Partnership with Japanese Education Leader
              </h3>

              <p className="mt-[2px] text-[22px] md:text-[24px] lg:text-[28px] font-semibold text-[#ff751f]">
                MiChiTech (KTC Holdings, Japan)
              </p>

              <p className="mt-3 max-w-[510px] text-small leading-[1.65] text-[#d7deed]">
                Worldwide presence of MiCHITECH, KTC Group – KTC Group of
                schools across the globe, bringing world-class Japanese
                education methodology to STEMx students.
              </p>

              <div className="mt-4 grid grid-cols-3 gap-[8px]">
                {countries.map((country) => (
                  <div
                    key={country}
                    className="flex h-[30px] items-center justify-center rounded-full bg-white px-2 text-[14px] sm:text-[14px] font-medium text-[#ff751f]"
                  >
                    {country}
                  </div>
                ))}
              </div>
            </div>

            <div className={`min-h-[296px] rounded-[12px] border border-[#e3e7ef] bg-white px-[20px] py-[20px] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg transition-all duration-700 ease-out ${isGlobalVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`} style={{ transitionDelay: '0.15s' }}>
              <div className="mb-4 flex items-center gap-2.5">
                <div className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#fff3e9] text-[#ff751f]">
                  <Trophy size={18} strokeWidth={1.8} />
                </div>
                <h3 className="font-semibold text-[18px] md:text-[18px] lg:text-[20px] text-[#24263a]">
                  Awards & Recognition
                </h3>
              </div>

              <div className="space-y-[7px]">
                {awards.map((award, index) => (
                  <div
                    key={award}
                    className={`
                      flex h-[40px] items-center rounded-[9px] border border-[#e5e9f0] bg-[#f8faff] px-[10px]
                      transition-all duration-500 ease-out
                      ${isGlobalVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
                    `}
                    style={{ transitionDelay: `${index * 0.04 + 0.25}s` }}
                  >
                    <div className="mr-2.5 flex h-[25px] w-[25px] shrink-0 items-center justify-center rounded-full bg-[#ff751f]">
                      <Trophy size={12} strokeWidth={2.5} className="text-white" />
                    </div>
                    <span className="text-[14px] md:text-[14px] font-medium text-[#36394a]">
                      {award}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PARTNER SECTION */}
      <section ref={partnerRef} className="p-common p-top p-bottom relative w-full bg-white overflow-hidden">
        <div className="mx-auto">
          <div className={`mb-8 text-center transition-all duration-700 ease-out ${isPartnerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="text-small uppercase tracking-[1.5px] text-[#ff7818] font-semibold mb-3">
              Channel Partner USP
            </div>
            <h2 className="text-[#202238] text-[22px] md:text-[24px] lg:text-[28px] font-bold leading-tight">
              Have an Incredible Potential
            </h2>
            <p className="mx-auto mt-3 text-body leading-[1.5] text-[#7a88a4]">
              This is a market in which there are many players as of yet, so it
              makes it all the more attractive and industry to enter.
            </p>
          </div>

          <div className={`overflow-hidden rounded-[9px] border border-[#e5e9f1] transition-all duration-700 ease-out ${isPartnerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`} style={{ transitionDelay: '0.1s' }}>
            <div className="grid grid-cols-[175px_1fr_1fr] bg-[#f8faff]">
              <div className="flex items-center px-4 py-3 text-small font-medium uppercase text-[#9aa3b5]">
                Requirements
              </div>

              <div className="bg-[#ff7518] px-4 py-3 text-center text-body font-bold uppercase text-white">
                Basic
              </div>

              <div className="bg-[#112147] px-4 py-3 text-center text-body font-bold uppercase text-white">
                Advanced
              </div>

              {requirements.map((item, index) => (
                <React.Fragment key={item.title}>
                  <div
                    className={`border-t border-[#e5e9f1] px-4 py-4 text-body font-semibold text-[#4d5870] ${
                      index % 2 === 0 ? "bg-[#f8faff]" : "bg-white"
                    }`}
                  >
                    {item.title}
                  </div>

                  <div className="border-l border-t border-[#e5e9f1] bg-white px-4 py-4 text-small leading-[1.5] text-[#818ba0]">
                    {item.basic}
                  </div>

                  <div className="border-l border-t border-[#e5e9f1] bg-white px-4 py-4 text-small leading-[1.5] text-[#818ba0]">
                    {item.advanced}
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-[1.05fr_0.95fr]">
            <section className={`transition-all duration-700 ease-out ${isPartnerVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`} style={{ transitionDelay: '0.2s' }}>
              <h2 className="mb-5 text-body font-bold text-[#18213d]">
                Advantages of STEMx Channel Partner
              </h2>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {partnerBenefits.map((benefit, index) => (
                  <div
                    key={benefit}
                    className={`
                      flex min-h-[28px] items-center gap-2 rounded-md border border-[#e7ebf2] bg-[#f9faff] px-2.5 py-1.5
                      transition-all duration-500 ease-out
                      ${isPartnerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
                    `}
                    style={{ transitionDelay: `${index * 0.04 + 0.25}s` }}
                  >
                    <CheckIcon />
                    <span className="text-body font-medium text-[#667087]">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className={`rounded-[9px] bg-[#112147] p-4 sm:p-5 transition-all duration-700 ease-out ${isPartnerVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`} style={{ transitionDelay: '0.3s' }}>
              <h2 className="mb-3 text-body font-semibold text-white">
                Channel Partner Training Details
              </h2>

              <div className="space-y-2">
                {trainingDetails.map((item, index) => (
                  <div
                    key={item}
                    className={`
                      flex items-center justify-between rounded-md bg-white px-3 py-2
                      transition-all duration-500 ease-out
                      ${isPartnerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
                    `}
                    style={{ transitionDelay: `${index * 0.05 + 0.35}s` }}
                  >
                    <span className="text-small font-medium text-[#4f5a70]">
                      {item}
                    </span>

                    <span className="flex items-center gap-1 rounded-full bg-[#ff7518] px-2 py-[2px] text-[10px] font-bold text-white">
                      <span className="text-[10px]">✓</span>
                      YES
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-3 rounded-[10px] bg-[#ff7518] px-4 py-3 text-white">
                <h3 className="mb-1 text-body font-bold">
                  Revenue Share Structure
                </h3>

                <p className="text-small leading-[1.5] text-white/95">
                  Buy STEM Kits with STEMx at standard kit cost and sell it at a more profitable price with schools/parents. 100% of kits should be purchased from STEMx.
                </p>
              </div>
            </section>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutStemx;