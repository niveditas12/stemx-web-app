import React, { useEffect, useRef, useState } from "react";
import {
  Lightbulb,
  UsersRound,
  Zap,
  BriefcaseBusiness,
  ExternalLink,
  Trophy,
  Target,
  Globe2,
  Wheat,
  Sprout,
  HeartPulse,
  ShieldCheck,
  Check,
  ChevronRight,
  Bot,
  Cpu,
  Microchip,
  CircuitBoard,
  Cog,
} from "lucide-react";

import robot1 from "../assets/images/robot11.jpg";
import robot2 from "../assets/images/ro1.jfif";
import robot3 from "../assets/images/ro2.jfif";

const benefits = [
  {
    title: "Skill Development",
    description:
      "Apply critical thinking, creativity, and real-world problem-solving skills through hands-on learning experiences.",
    icon: Lightbulb,
  },
  {
    title: "Teamwork & Collaboration",
    description:
      "Enhance communication, cooperation, and resilience through team-based competitions and challenges.",
    icon: UsersRound,
  },
  {
    title: "Innovation & Creativity",
    description:
      "Explore new ideas, test prototypes, and iterate on solutions in a supportive environment.",
    icon: Zap,
  },
  {
    title: "Career Readiness",
    description:
      "Develop crucial skills for Industry 4.0, preparing students for future careers in AI, robotics, and technology.",
    icon: BriefcaseBusiness,
  },
];

const competitions = [
  {
    type: "National Competition",
    typeColor: "bg-orange-500",
    title: "INDIA ROBOTICS LEAGUE AI (IRL™)",
    description:
      "A truly Indian robotics competition dedicated to science, technology, and engineering. Hosted by BHARAT STEM TRUST & STEM, IRL™ is a festival of competitions featuring autonomous robots, encouraging students to learn STEM and Computer Science principles through hands-on engagement.",
    button: "Learn More about IRL",
    scrollTo: "irl-section",
    image: robot2,
  },
  {
    type: "International Competition",
    typeColor: "bg-teal-500",
    title: "FIRST® LEGO® League & World Robot Olympiad",
    description:
      "A global robotics program introducing STEM to children ages 4–16 through hands-on learning. Participants gain real-world problem-solving experience while building a better future together.",
    button: "Learn More about FLL & WRO",
    scrollTo: "irl-section",
    image: robot3,
  },
];

const sponsors = [
  { icon: Bot, color: "#ff7918" },
  { icon: Cpu, color: "#ff7918" },
  { icon: Microchip, color: "#ff7918" },
  { icon: CircuitBoard, color: "#ff7918" },
  { icon: Cog, color: "#ff7918" },
];
const missionCards = [
  {
    icon: Target,
    label: "WHAT WE VALUE",
    title: "Abdul Indian Robotics League",
    text: "IRL is a robotics competition in India committed to advancing Science, Technology, and Engineering.",
    color: "blue",
  },
  {
    icon: Lightbulb,
    label: "OUR MISSION",
    title: "Empowering Creativity & Problem Solving",
    text: "Our mission is to help young people develop their creativity and problem solving skills in a fun and engaging way.",
    color: "orange",
  },
  {
    icon: Globe2,
    label: "OUR VISION",
    title: "A Nationwide STEM Robotics Festival",
    text: "Inspired by HATARI STEM TRUST across India is a festival of competitions with autonomous robots that encourages students to learn STEM while having fun.",
    color: "teal",
  },
];

const sdgCards = [
  {
    icon: Wheat,
    title: "End Hunger",
    text: "A goal to eliminate hunger worldwide.",
  },
  {
    icon: Sprout,
    title: "Promote Sustainable Agriculture",
    text: "Encouraging practices that support sustainable farming.",
  },
  {
    icon: HeartPulse,
    title: "Improve Nutrition",
    text: "Focusing on better nutrition for all.",
  },
  {
    icon: ShieldCheck,
    title: "Achieve Food Security",
    text: "Ensuring access to sufficient food for everyone.",
  },
];

const openPoints = [
  "A project-based competition where students create their own innovative intelligent robotics/electronics solution or software-based coding relating to the SDG theme.",
  "There is no restriction on the use of materials, including free choice of controllers, motors, sensors, etc.",
  "Teams will present their project and robot model to a group of judges on the competition day.",
  "Awards are eligible for open category as regular category.",
];

const regularPoints = [
  "A challenge-based competition where students must design, construct, and program an autonomous robot that can solve specific challenges on a field.",
  "Because the field is set up randomly each round, the robot needs to be able to make its own decisions during the run.",
  "All parts of the robot, including controller, motors, and sensors must be from STEMx Robotics (Only Designed for IRL).",
];

const openStats = [
  ["250+", "Teams"],
  ["3–12", "Grade"],
  ["2000+", "Audience"],
  ["India", "Venue"],
];

const regularStats = [
  ["250+", "Teams"],
  ["3–12", "Grade"],
  ["2000+", "Audience"],
  ["India", "Venue"],
];

const processOpen = [
  "Learn about IRL",
  "Register for IRL",
  "Decide Your Team",
  "Submit Your Idea",
  "Get... Get... Go...",
];

const processRegular = [
  "Learn about IRL",
  "Register for IRL",
  "Decide Your Team",
  "Submit Your Idea",
  "Get... Set... Go...",
];

const CompetitionCard = ({
  type,
  typeColor,
  title,
  description,
  button,
  scrollTo,
  image,
  index,
  isVisible,
}) => {
  const handleClick = () => {
    if (scrollTo) {
      const element = document.getElementById(scrollTo);
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  };

  return (
    <div 
      className={`
        overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md
        transition-all duration-500 ease-out
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
      `}
      style={{ transitionDelay: `${index * 0.08 + 0.15}s` }}
    >
      <div
        className="relative h-[152px] bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
      >
        <div className="absolute inset-0 bg-black/40" />

        <div className="absolute bottom-3 left-3 z-10">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-small font-semibold text-white ${typeColor}`}
          >
            <Trophy size={10} />
            {type}
          </span>
        </div>
      </div>

      <div className="px-3 py-3">
        <h3 className="text-[18px] md:text-[20px] lg:text-[20px] font-semibold leading-[1.2]">
          {title}
        </h3>

        <p className="text-[15px] md:text-[16px] lg:text-[15px] leading-[1.4] text-[#7b89a4] mt-[8px]">
          {description}
        </p>

        <button
          type="button"
          onClick={handleClick}
          className="inline-flex items-center gap-1 rounded bg-[#17376b] mt-[12px] px-3 py-1.5 text-small font-medium text-white transition hover:bg-[#102b58]"
        >
          <ExternalLink size={10} />
          {button}
        </button>
      </div>
    </div>
  );
};

function MissionCard({ card, index, isVisible }) {
  const Icon = card.icon;

  const colors = {
    blue: {
      icon: "bg-[#183b72] text-white",
      label: "text-[#ee7522]",
    },
    orange: {
      icon: "bg-[#f47c20] text-white",
      label: "text-[#f47c20]",
    },
    teal: {
      icon: "bg-[#078d8b] text-white",
      label: "text-[#078d8b]",
    },
  };

  return (
    <div 
      className={`
        rounded-xl border border-[#e7eaf0] mb-16 mt-10 bg-white px-4 py-3.5 shadow-[0_1px_4px_rgba(15,23,42,0.02)] transition-all duration-300 hover:-translate-y-1 hover:shadow-md
        transition-all duration-500 ease-out
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
      `}
      style={{ transitionDelay: `${index * 0.1 + 0.1}s` }}
    >
      <div
        className={`mb-2.5 flex h-5 w-5 items-center justify-center rounded-full ${colors[card.color].icon}`}
      >
        <Icon size={10} strokeWidth={2.5} />
      </div>

      <p
        className={`mb-2 text-small font-bold tracking-[0.08em] ${colors[card.color].label}`}
      >
        {card.label}
      </p>

      <h3 className="mb-1.5 text-[19px] md:text-[19px] lg:text-[18px] leading-[1.2] text-[#17233d]">
        {card.title}
      </h3>

      <p className="text-[15px] md:text-[16px] lg:text-[15px] leading-[1.55] text-[#7a8498]">
        {card.text}
      </p>
    </div>
  );
}

function SDGCard({ card, index, isVisible }) {
  const Icon = card.icon;

  return (
    <div 
      className={`
        flex min-h-[80px] flex-1 flex-col rounded-xl bg-[#20457d] px-3 py-2.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md
        transition-all duration-500 ease-out
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
      `}
      style={{ transitionDelay: `${index * 0.08 + 0.2}s` }}
    >
      <div className="mb-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#f47c20] text-white">
        <Icon size={10} strokeWidth={2.5} />
      </div>

      <h3 className="text-[16px] font-bold text-white">{card.title}</h3>

      <p className="mt-1 text-[13px] leading-[1.45] text-[#c3d0e5]">
        {card.text}
      </p>
    </div>
  );
}

function StepItem({ number, text }) {
  return (
    <div className="flex items-center gap-1">
      <span className="flex h-[12px] w-[12px] shrink-0 items-center justify-center rounded-full bg-[#ff7518] text-[6px] font-bold text-white">
        {number}
      </span>

      <span className="whitespace-nowrap rounded bg-[#f7f8fb] px-2 py-[4px] text-[12px] font-medium text-[#28324a]">
        {text}
      </span>

      <ChevronRight size={7} className="text-[#8790a2]" />
    </div>
  );
}

function Stats({ stats }) {
  return (
    <div className="mt-3 grid grid-cols-4 rounded-lg bg-[#fff0df] px-2 py-2.5">
      {stats.map(([value, label], index) => (
        <div key={index} className="text-center">
          <div className="text-[12px] font-bold text-[#23457b]">
            {value}
          </div>

          <div className="mt-0.5 text-[14px] text-[#68738a]">
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}

function RegistrationProcess({ items }) {
  return (
    <div className="mt-8">
      <h4 className="mb-4 text-[14px] font-bold uppercase tracking-wide text-[#26304a]">
        Registration Process
      </h4>

      <div className="flex mb-4 flex-wrap gap-x-1 gap-y-1">
        {items.map((item, index) => (
          <StepItem
            key={index}
            number={index + 1}
            text={item}
          />
        ))}
      </div>
    </div>
  );
}

function CategoryCard({
  type,
  title,
  badge,
  points,
  stats,
  process,
  index,
  isVisible,
}) {
  const isOpen = type === "open";

  return (
    <div
      className={`
        overflow-hidden rounded-xl border ${isOpen ? "border-[#ff7518]" : "border-[#23457b]"} bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-md
        transition-all duration-500 ease-out
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
      `}
      style={{ transitionDelay: `${index * 0.1 + 0.2}s` }}
    >
      <div
        className={`flex h-[40px] items-center justify-between px-3.5 ${isOpen ? "bg-[#ff7518]" : "bg-[#23457b]"}`}
      >
        <h3 className="text-[14px] md:text-[14px] lg:text-[14px] leading-[1.4] font-bold text-white">
          {title}
        </h3>

        <span
          className={`rounded-full px-4 py-[6px] text-[11px] font-medium ${isOpen ? "bg-white text-[#ff7518]" : "bg-white text-[#ff7518]"}`}
        >
          {badge}
        </span>
      </div>

      <div className="px-3 py-3">
        <div className="space-y-2">
          {points.map((point, pointIndex) => (
            <div key={pointIndex} className="flex items-start gap-2">
              <div
                className={`mt-[7px] flex h-[10px] w-[10px] shrink-0 items-center justify-center rounded-full ${isOpen ? "bg-[#ff7518]" : "bg-[#23457b]"}`}
              >
                <Check size={6} strokeWidth={3} className="text-white" />
              </div>

              <p className="text-[14px] leading-[1.5] text-[#404a60]">
                {point}
              </p>
            </div>
          ))}
        </div>

        <Stats stats={stats} />

        <RegistrationProcess items={process} />

        {!isOpen && (
          <button className="mt-3 flex h-[50px] w-full items-center justify-center gap-1.5 rounded-[40px] bg-[#23457b] text-[14px] font-semibold text-white transition hover:bg-[#193660]">
            <ExternalLink size={14} />
            Register for Regular Category
          </button>
        )}

        {isOpen && (
          <>
            <div className="mt-3">
              <h4 className="mb-1.5 text-[14px] font-bold uppercase tracking-wide text-[#26304a]">
                Direct Entry (Online)
              </h4>

              <div className="flex flex-wrap gap-x-1 gap-y-1">
                {process.map((item, itemIndex) => (
                  <StepItem
                    key={itemIndex}
                    number={itemIndex + 1}
                    text={item}
                  />
                ))}
              </div>
            </div>

            <div className="mt-3">
              <h4 className="mb-1.5 text-[14px] font-bold uppercase tracking-wide text-[#26304a]">
                Venue Entry (Offline)
              </h4>

              <div className="flex flex-wrap gap-x-1 gap-y-1">
                {[
                  "Learn about IRL",
                  "Register for IRL",
                  "Decide Your Team",
                  "Showcase at Venue",
                  "Get... Set... Go...",
                ].map((item, itemIndex) => (
                  <StepItem
                    key={itemIndex}
                    number={itemIndex + 1}
                    text={item}
                  />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const scrollToTheme = () => {
  const element = document.getElementById('theme-section');
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
};

const WhyParticipate = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isCompetitionVisible, setIsCompetitionVisible] = useState(false);
  const [isIRLVisible, setIsIRLVisible] = useState(false);
  const [isThemeVisible, setIsThemeVisible] = useState(false);
  const [isCategoryVisible, setIsCategoryVisible] = useState(false);
  
  const sectionRef = useRef(null);
  const competitionRef = useRef(null);
  const irlRef = useRef(null);
  const themeRef = useRef(null);
  const categoryRef = useRef(null);

  // For Benefits Section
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

  // For Competition Section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsCompetitionVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (competitionRef.current) {
      observer.observe(competitionRef.current);
    }

    return () => {
      if (competitionRef.current) {
        observer.unobserve(competitionRef.current);
      }
    };
  }, []);

  // For IRL Section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsIRLVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (irlRef.current) {
      observer.observe(irlRef.current);
    }

    return () => {
      if (irlRef.current) {
        observer.unobserve(irlRef.current);
      }
    };
  }, []);

  // For Theme Section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsThemeVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (themeRef.current) {
      observer.observe(themeRef.current);
    }

    return () => {
      if (themeRef.current) {
        observer.unobserve(themeRef.current);
      }
    };
  }, []);

  // For Category Section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsCategoryVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (categoryRef.current) {
      observer.observe(categoryRef.current);
    }

    return () => {
      if (categoryRef.current) {
        observer.unobserve(categoryRef.current);
      }
    };
  }, []);

  return (
    <>
      {/* WHY PARTICIPATE SECTION */}
      <section ref={sectionRef} className="p-common p-top p-bottom relative xl-screen-padding w-full bg-[#f7f9fc] overflow-hidden">
        <div>
          <div className={`mb-1 text-center transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="text-small uppercase tracking-[1.5px] text-[#ff7818] font-semibold mb-3">
              WHY JOIN?
            </p>
          </div>

          <h2 className={`text-[#202238] text-[22px] text-center mb-[25px] md:text-[24px] lg:text-[28px] font-bold leading-tight transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '0.1s' }}>
            Why Participate in Competitions?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {benefits.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className={`
                    min-h-[140px] rounded-[12px] border border-[#e5e8ee] bg-white px-[16px] py-[14px] transition-all duration-300 hover:-translate-y-1 hover:shadow-md
                    transition-all duration-500 ease-out
                    ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
                  `}
                  style={{ transitionDelay: `${index * 0.06 + 0.2}s` }}
                >
                  <div className="mb-[10px] flex h-[32px] w-[32px] items-center justify-center rounded-[8px] bg-[#fff3e8]">
                    <Icon size={16} strokeWidth={1.8} className="text-[#ff7518]" />
                  </div>

                  <h3 className="text-[18px] md:text-[20px] lg:text-[20px] font-semibold leading-[1.2]">
                    {item.title}
                  </h3>

                  <p className="text-[15px] md:text-[16px] lg:text-[15px] leading-[1.4] text-[#7b89a4] mt-[8px]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMPETITIONS SECTION */}
      <section ref={competitionRef} className="p-common xl-screen-padding p-top p-bottom relative w-full bg-white overflow-hidden">
        <div>
          <div className={`mb-4 transition-all duration-700 ease-out ${isCompetitionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="text-small uppercase tracking-[1.5px] text-[#ff7818] font-semibold mb-3">
              Competitions
            </p>

            <h2 className="text-[#202238] text-[22px] mb-[5px] md:text-[24px] lg:text-[28px] font-bold leading-tight">
              Our Competitions
            </h2>

            <p className="mx-auto text-body leading-[1.5] text-[#7a88a4]">
              Schools can participate in national and international robotics & AI competitions.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {competitions.map((competition, index) => (
              <CompetitionCard
                key={competition.title}
                {...competition}
                index={index}
                isVisible={isCompetitionVisible}
              />
            ))}
          </div>
        </div>
      </section>

      {/* IRL SECTION */}
      <section ref={irlRef} id="irl-section" className="p-common xl-screen-padding p-top p-bottom relative w-full bg-[#203f73] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
          <div className={`max-w-xl transition-all duration-700 ease-out ${isIRLVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <span className="inline-flex items-center rounded-full bg-[#ff7918] px-3 py-1 text-small font-semibold uppercase tracking-wide text-white">
              Welcome to
            </span>

            <h1 className="mt-5 text-[28px] md:text-[36px] lg:text-[42px] font-bold leading-tight text-white">
              INDIA ROBOTICS LEAGUE
            </h1>

            <h2 className="mt-1 text-[24px] md:text-[30px] lg:text-[34px] font-bold text-[#ff7918]">
              – SEASON 7
            </h2>

            <div className="mt-6">
              <p className="text-body font-medium text-gray-300">
                Theme: <span className="text-white">Food For All</span>
              </p>

              <p className="mt-2 max-w-md text-body leading-relaxed text-gray-300">
                A Journey Towards Sustainable Eating – Join us for India's Biggest Robotics Competition
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button className="flex items-center gap-2 rounded-md bg-[#ff7918] px-5 py-2.5 text-btn font-semibold text-white transition hover:bg-[#e9670b]">
                <span className="text-xs">◉</span>
                About IRL
              </button>

              <button
                onClick={scrollToTheme}
                className="flex items-center gap-2 rounded-md border border-white px-5 py-2.5 text-btn font-semibold text-white transition hover:bg-white hover:text-[#203f73]"
              >
                <span className="text-xs">⌘</span>
                Explore Themes
              </button>
            </div>

            <div className="mt-8">
              <p className="mb-3 text-small uppercase tracking-widest text-gray-300">
                Our Sponsored Partners
              </p>

              <div className="flex gap-2">
                {sponsors.map((sponsor, index) => {
                  const Icon = sponsor.icon;
                  return (
                    <div
                      key={index}
                      className="flex h-9 w-11 items-center justify-center rounded-md bg-white shadow-sm"
                    >
                      <Icon size={15} className="text-[#ff7918]" />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className={`flex justify-center lg:justify-end transition-all duration-700 ease-out ${isIRLVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`} style={{ transitionDelay: '0.15s' }}>
            <div className="relative w-full max-w-[590px] overflow-hidden rounded-lg">
              <img
                src={robot1}
                alt="India Robotics League"
                className="h-[280px] w-full object-cover md:h-[330px]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* THEME SECTION */}
      <section ref={themeRef} id="theme-section" className="p-common xl-screen-padding p-top p-bottom relative w-full bg-[#f7f9fc] overflow-hidden">
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {missionCards.map((card, index) => (
              <MissionCard key={index} card={card} index={index} isVisible={isThemeVisible} />
            ))}
          </div>

          <div className={`mt-8 rounded-xl bg-[#11284f] px-5 py-5 sm:px-6 transition-all duration-700 ease-out ${isThemeVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`} style={{ transitionDelay: '0.3s' }}>
            <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="mb-1 text-small font-bold tracking-[0.08em] text-[#f47c20]">
                  2024–2025 THEME
                </p>

                <h1 className="text-[20px] md:text-[24px] lg:text-[28px] font-bold leading-tight text-white">
                  Food for All
                </h1>

                <p className="mt-2 max-w-[600px] text-body leading-[1.5] text-[#c6d1e4]">
                  The mission this year is to build a robot/project that supports the way we grow, share, and consume food. Your project should focus around at least one of the SDG 2 goals of sustainable development.
                </p>
              </div>

              <div className="shrink-0 rounded-full bg-[#f47c20] px-6 py-3 text-center text-white shadow-sm">
                <div className="text-[14px] font-bold leading-none">
                  SDG Goal 2
                </div>
                <div className="mt-0.5 text-[10px] leading-none opacity-90">
                  Zero Hunger
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {sdgCards.map((card, index) => (
                <SDGCard key={index} card={card} index={index} isVisible={isThemeVisible} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section ref={categoryRef} className="p-common xl-screen-padding p-top p-bottom relative w-full bg-white overflow-hidden">
        <div>
          <div className={`mb-6 text-center transition-all duration-700 ease-out ${isCategoryVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="mb-3 text-small font-semibold uppercase tracking-[1.5px] text-[#ff7518]">
              Compete
            </p>
            <h1 className="text-[22px] md:text-[24px] lg:text-[28px] font-bold leading-none text-[#20263a]">
              Explore Our Categories
            </h1>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <CategoryCard
              type="open"
              title="IRL Open Category"
              badge="Project-based"
              points={openPoints}
              stats={openStats}
              process={processOpen}
              index={0}
              isVisible={isCategoryVisible}
            />

            <CategoryCard
              type="regular"
              title="IRL Regular Category"
              badge="Challenge-based"
              points={regularPoints}
              stats={regularStats}
              process={processRegular}
              index={1}
              isVisible={isCategoryVisible}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default WhyParticipate;