import React, { useEffect, useRef, useState } from "react";
import {
  Clock3,
  Users,
  Monitor,
  BookOpen,
  Award,
  ShieldCheck,
  Info,
} from "lucide-react";

import session1 from "../assets/images/session1.jpg";
import session2 from "../assets/images/session2.jpg";
import session3 from "../assets/images/session4.jpg";
import session4 from "../assets/images/session4.jpg";

import ai1 from "../assets/images/ai1.jpg";
import ai2 from "../assets/images/ai2.jpg";
import ai3 from "../assets/images/ai3.jpg";

const programs = [
  {
    title: "Early STEM",
    grade: "Grade 1",
    color: "bg-[#0d9c91]",
    icon: "✿",
    items: [
      "Scratch Jr Coding",
      "Sequencing",
      "Virtual LEGO Robos",
      "3D Design",
      "Story Telling",
    ],
  },
  {
    title: "Primary",
    grade: "Grade 2–5",
    color: "bg-[#f87918]",
    icon: "▣",
    items: [
      "Scratch Coding",
      "Virtual LEGO Robotics",
      "Mobile App Development",
      "Virtual Electronics & Circuits",
      "Animation",
      "3D Design in CAD Software",
      "HTML CSS Coding",
      "ROBOTICS with Hardware Kit",
    ],
  },
  {
    title: "Middle School",
    grade: "Grade 6–7",
    color: "bg-[#234477]",
    icon: "‹›",
    items: [
      "HTML CSS Coding",
      "JAVA Script Coding",
      "Virtual Electronics with C++ Coding",
      "unior Python Coding",
      "LEGO Robotics",
      "3D Designing",
      "Mobile App Development",
      "ROBOTICS with Hardware Kit",
    ],
  },
  {
    title: "Secondary",
    grade: "Grade 8–12",
    color: "bg-[#234477]",
    icon: "▣",
    items: [
      "Python Programming",
      "Artificial Intelligence",
      "Machine Learning",
      "Virtual Electronics with C++",
      "LEGO Robotics with Python",
      "Internet of Things (IoT)",
      "3D Printing",
    ],
  },
];

const courses = [
  {
    grade: "Grade 3 till 12",
    title: "Mobile App Development",
    image: session1,
    items: [
      "Learn to design the User Interface and understand different programming concepts for interacting with elements on screen.",
      "Learn the use of various internal sensors of mobile phones.",
      "Create games and real-life applications during the learning process.",
      "Publish apps online, code & troubleshoot.",
    ],
  },
  {
    grade: "Grade 3 till 12",
    title: "3D & Product Design",
    image: session2,
    items: [
      "Design and program 3D prototypes using CAD software.",
      "Have you ever wanted to see something you design come to life, and become reality. Anything you see around you is designed in a CAD Software & then prototyped with a 3D Printer. Ex: Specs, Pen, Phone, Laptop, Drones etc.",
      "Learn basic Physics such as Scaling, Ratios and Dimensions.",
      "Gain Prototyping & Designing skills for additive manufacturing of the future.",
    ],
  },
  {
    grade: "Grade 6 till 12",
    title: "JavaScript",
    image: session3,
    items: [
      "Brush up on HTML concepts and forms",
      "Programming concepts such as variables, arrays, conditionals, loops, functions etc.",
      "Write and deploy Code to solve practical web design problems.",
      "Create a dynamic digital application on a website using button click, character typed, or mouse movement.",
      "Create simple games and animation using JavaScript."
    ],
  },
  {
    grade: "Grade 6 till 12",
    title: "Python Coding",
    image: session4,
    items: [
      "Python is a widely used general-purpose, text-based programming language used to build just about anything. Great for backend web development, data science and analysis, artificial intelligence, and scientific computing.",
      "Learn the basic syntax and functions used for Python.",
      "Apply the algorithmic approach to solve challenges.",
    ],
  },
];

const kitCourses = [
  {
    image: ai1,
    grade: "Grade 1–2",
    title: "LEGO Robotics — Playdynamics",
    description:
      "Basic mechanical principles, gears, levers, pulleys, wheels and axles. Investigating force, buoyancy, and balance through design challenges.",
    tags: ["LEGO Bike", "Scissor Lift", "Triangle Shape", "Merry-go-round"],
  },
  {
    image: ai2,
    grade: "Grade 3–10",
    title: "LEGO Robotics — Playdynamics & Peacee",
    description:
      "Programming, control, interaction of hardware and software. Use of actuators and sensors. Critical thinking and collaboration skills.",
    tags: ["Base Bot", "Automatic Rope Walker"],
  },
  {
    image: ai3,
    grade: "Grade 5–10",
    title: "Electronics & IoT Kit",
    description:
      "Learn to create circuits and use resistors. Introduction to Ohm's law and electronics. Build smart devices with Arduino, hands-on experience with sensors and actuators.",
    tags: ["Arduino Programming Kit", "Optical Sensor Kit"],
  },
];

const plans = [
  {
    duration: "3 months",
    sessions: "12 sessions",
    price: "₹999",
  },
  {
    duration: "6 months",
    sessions: "24 sessions",
    price: "₹999",
    active: true,
  },
  {
    duration: "9 months",
    sessions: "36 sessions",
    price: "₹999",
  },
];

const details = [
  {
    icon: Clock3,
    title: "Session Duration",
    value: "60 Minutes / Session",
  },
  {
    icon: Users,
    title: "Class Mode",
    value: "1 Teacher : 1 Student",
  },
  {
    icon: Monitor,
    title: "Requirements",
    value: "Computer & strong internet",
  },
  {
    icon: BookOpen,
    title: "Curriculum",
    value: "Proven curriculum & STEM certified trainers",
  },
  {
    icon: Award,
    title: "Mentor",
    value: "Highly qualified STEM Engineers take classes",
  },
  {
    icon: ShieldCheck,
    title: "Certification",
    value: "Internationally approved STEM.org E-Certification",
  },
];

const ProgramCard = ({ program, index, isVisible }) => {
  return (
    <div 
      className={`
        overflow-hidden rounded-xl border border-[#e5e7eb] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition-all duration-300 hover:-translate-y-1 hover:shadow-md
        transition-all duration-500 ease-out
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
      `}
      style={{ transitionDelay: `${index * 0.06 + 0.1}s` }}
    >
      <div
        className={`${program.color} flex h-[48px] items-center gap-3 px-3 text-white`}
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[18px] font-bold text-[#f87918]">
          {program.icon}
        </div>

        <div className="leading-none py-2">
          <h3 className="text-sm font-bold tracking-tight">
            {program.title}
          </h3>
          <p className="text-[12px] opacity-90">{program.grade}</p>
        </div>
      </div>

      <div className="min-h-[155px] px-3 py-3">
        <ul className="space-y-1.5">
          {program.items.map((item, itemIndex) => (
            <li
              key={itemIndex}
              className="relative pl-3 text-[11px] leading-[1.4] text-[13px] text-[#4b5563]"
            >
              <span className="absolute left-0 top-1.5 h-1.5 w-1.5 rounded-full bg-[#ff7117]" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const CourseCard = ({ course, index, isVisible }) => {
  return (
    <div 
      className={`
        flex min-h-[140px] overflow-hidden rounded-xl border border-[#e3e7ed] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-md
        transition-all duration-500 ease-out
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
      `}
      style={{ transitionDelay: `${index * 0.06 + 0.1}s` }}
    >
      <div className="w-[27%] shrink-0 overflow-hidden bg-[#eef1f2]">
        {course.image ? (
          <img
            src={course.image}
            alt={course.title}
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            className="h-full w-full"
            style={{
              backgroundImage: `
                linear-gradient(45deg, #e7e7e7 25%, transparent 25%),
                linear-gradient(-45deg, #e7e7e7 25%, transparent 25%),
                linear-gradient(45deg, transparent 75%, #e7e7e7 75%),
                linear-gradient(-45deg, transparent 75%, #e7e7e7 75%)
              `,
              backgroundSize: "14px 14px",
              backgroundPosition: "0 0, 0 7px, 7px -7px, -7px 0px",
            }}
          />
        )}
      </div>

      <div className="flex-1 px-4 py-3">
        <div className="mb-1.5 flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded bg-[#fff2e9] text-[12px] text-[#ff7117]">
            ✥
          </span>
          <span className="text-sm font-bold tracking-tight text-[#ff7117]">
            {course.grade}
          </span>
        </div>

        <h3 className="text-sm mb-3 font-bold tracking-tight text-[#242638]">
          {course.title}
        </h3>

        <ul className="space-y-1">
          {course.items.map((item, itemIndex) => (
            <li
              key={itemIndex}
              className="relative pl-4 text-[13px] leading-[1.4] text-[#596273]"
            >
              <span className="absolute left-0 top-1.5 h-1.5 w-1.5 rounded-full bg-[#ff7117]" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const KitCourseCard = ({ course, index, isVisible }) => {
  return (
    <article 
      className={`
        overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md
        transition-all duration-500 ease-out
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
      `}
      style={{ transitionDelay: `${index * 0.06 + 0.1}s` }}
    >
      <div className="h-[135px] overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="px-4 py-3.5">
        <p className="text-sm mb-3 font-bold tracking-tight text-[#ff7117]">
          {course.grade}
        </p>

        <h3 className="text-sm mb-3 font-bold tracking-tight text-[#242638]">
          {course.title}
        </h3>

        <p className="relative text-[14px] leading-[1.4] text-[#596273]">
          {course.description}
        </p>

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {course.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};

const OnlineTechnology = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isCourseVisible, setIsCourseVisible] = useState(false);
  const [isKitVisible, setIsKitVisible] = useState(false);
  const [isPlanVisible, setIsPlanVisible] = useState(false);
  
  const sectionRef = useRef(null);
  const courseRef = useRef(null);
  const kitRef = useRef(null);
  const planRef = useRef(null);

  // For Programs Section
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

  // For Courses Section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsCourseVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (courseRef.current) {
      observer.observe(courseRef.current);
    }

    return () => {
      if (courseRef.current) {
        observer.unobserve(courseRef.current);
      }
    };
  }, []);

  // For Kit Section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsKitVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (kitRef.current) {
      observer.observe(kitRef.current);
    }

    return () => {
      if (kitRef.current) {
        observer.unobserve(kitRef.current);
      }
    };
  }, []);

  // For Plan Section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsPlanVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (planRef.current) {
      observer.observe(planRef.current);
    }

    return () => {
      if (planRef.current) {
        observer.unobserve(planRef.current);
      }
    };
  }, []);

  return (
    <main className="min-h-screen bg-white font-sans text-[#242638]">
      {/* PROGRAMS SECTION */}
      <section ref={sectionRef} className="border-t border-[#d8c28e] bg-white overflow-hidden">
        <div className="p-common p-top pt-header">
          <div className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="text-small text-center uppercase tracking-[1.5px] text-[#ff7818] font-semibold mb-3">
              Live Online STEM Regular Program
            </p>

            <h2 className="text-[#202238] text-center text-[22px] mb-[5px] md:text-[24px] lg:text-[28px] font-bold leading-tight">
              Science · Technology · Engineering · Math
            </h2>

            <p className="mx-auto text-body text-center leading-[1.5] text-[#7a88a4]">
              Online STEM Curriculum with Live Mentor — 3+ Years in Online
              Learning · Labs · Curriculum
              <br />
              · Competitions · Support
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 pb-8 sm:grid-cols-4">
            {programs.map((program, index) => (
              <ProgramCard key={program.title} program={program} index={index} isVisible={isVisible} />
            ))}
          </div>
        </div>
      </section>

      {/* COURSES SECTION */}
      <section ref={courseRef} className="bg-[#f6f8fc] p-common p-bottom pt-[40px] overflow-hidden">
        <div className="mx-auto">
          <div className={`transition-all duration-700 ease-out ${isCourseVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="text-small text-center uppercase tracking-[1.5px] text-[#ff7818] font-semibold mb-3">
              Online Sessions With Interactive Software Platforms
            </p>

            <h2 className="text-[#202238] text-center text-[22px] md:text-[24px] lg:text-[28px] font-bold leading-tight">
              Explore Our Course Modules
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {courses.map((course, index) => (
              <CourseCard key={course.title} course={course} index={index} isVisible={isCourseVisible} />
            ))}
          </div>
        </div>
      </section>

      {/* KIT SECTION */}
      <section ref={kitRef} className="p-common p-top p-bottom relative w-full bg-slate-50 overflow-hidden">
        <div className="mx-auto rounded-xl bg-white px-5 py-8 sm:px-8">
          <div className={`mb-6 text-center transition-all duration-700 ease-out ${isKitVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="text-small uppercase tracking-[1.5px] text-[#ff7818] font-semibold mb-3">
              Hands-on learning
            </p>

            <h2 className="text-[#202238] text-[22px] md:text-[24px] lg:text-[28px] font-bold leading-tight">
              Robotics & AI with Kit
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {kitCourses.map((course, index) => (
              <KitCourseCard key={course.title} course={course} index={index} isVisible={isKitVisible} />
            ))}
          </div>
        </div>
      </section>

      {/* PLAN SECTION */}
      <section ref={planRef} className="p-common p-top p-bottom relative w-full bg-white overflow-hidden">
        <div className="mx-auto">
          <div className={`mb-8 text-center transition-all duration-700 ease-out ${isPlanVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="text-small uppercase tracking-[1.5px] text-[#ff7818] font-semibold mb-3">
              PROGRAM DETAILS
            </p>

            <h2 className="text-[#202238] text-[22px] md:text-[24px] lg:text-[28px] font-bold leading-tight">
              Sessions & Fees
            </h2>

            <p className="mx-auto mt-3 text-body leading-[1.5] text-[#7a88a4]">
              For Grade 1–12 · All plans at the same per-session rate
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
            <div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {plans.map((plan, index) => (
                  <div
                    key={plan.duration}
                    className={`
                      flex min-h-[150px] flex-col rounded-xl border px-5 py-5 text-center transition duration-300 hover:-translate-y-1 hover:shadow-md
                      transition-all duration-500 ease-out
                      ${isPlanVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
                      ${plan.active
                        ? "border-orange-500 bg-orange-500"
                        : "border-slate-200 bg-white"
                      }
                    `}
                    style={{ transitionDelay: `${index * 0.06 + 0.1}s` }}
                  >
                    <h2
                      className={`text-lg font-bold ${
                        plan.active ? "text-white" : "text-slate-800"
                      }`}
                    >
                      {plan.duration}
                    </h2>

                    <p
                      className={`mt-0.5 text-sm ${
                        plan.active ? "text-orange-100" : "text-slate-400"
                      }`}
                    >
                      {plan.sessions}
                    </p>

                    <div className="mt-3">
                      <span
                        className={`text-2xl font-bold ${
                          plan.active ? "text-white" : "text-orange-500"
                        }`}
                      >
                        {plan.price}
                      </span>

                      <p
                        className={`text-sm ${
                          plan.active ? "text-orange-100" : "text-slate-400"
                        }`}
                      >
                        / session
                      </p>
                    </div>

                    <button
                      className={`mt-6 h-10 w-full rounded-lg text-sm font-medium transition ${
                        plan.active
                          ? "bg-white text-orange-500 hover:bg-orange-50"
                          : "bg-orange-500 text-white hover:bg-orange-600"
                      }`}
                    >
                      Enroll Now
                    </button>
                  </div>
                ))}
              </div>

              <div className={`mt-4 flex items-center gap-3 rounded-full border border-slate-100 bg-slate-50 px-5 py-3 transition-all duration-700 ease-out ${isPlanVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`} style={{ transitionDelay: '0.2s' }}>
                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-orange-400">
                  <Info size={10} className="text-orange-500" />
                </div>

                <p className="text-sm leading-tight text-slate-400">
                  All plans available for Grade 1 to Grade 12. Session price of
                  ₹999/session remains consistent across all durations.
                </p>
              </div>
            </div>

            {/* DETAILS CARD - Right se aayega */}
            <div className={`rounded-2xl bg-[#10224b] px-6 py-5 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg transition-all duration-700 ease-out ${isPlanVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`} style={{ transitionDelay: '0.15s' }}>
              <h2 className="mb-3 text-lg font-bold">Program Details</h2>

              <div>
                {details.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className={`flex gap-3 py-3 ${
                        index !== details.length - 1
                          ? "border-b border-white/20"
                          : ""
                      }`}
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-orange-500">
                        <Icon size={15} strokeWidth={2.2} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-sm font-semibold leading-none text-white">
                          {item.title}
                        </p>

                        <p className="mt-1 text-xs leading-[1.3] text-white/90">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default OnlineTechnology;