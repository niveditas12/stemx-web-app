import React from "react";
import {
  Plane,
  Rocket,
  Circle,
  Headphones,
  Printer,
  Bot,
  Users,
  GraduationCap,
  BookOpen,
  ClipboardList,
} from "lucide-react";

const workshops = [
  {
    title: "Drone Workshops",
    icon: Plane,
    description:
      "Engage in hands-on learning with drones and explore their applications in various fields.",
  },
  {
    title: "Space & Astronomy Workshops",
    icon: Rocket,
    description:
      "Discover the wonders of the universe through interactive sessions and hands-on activities.",
  },
  {
    title: "Doom Planetarium Show",
    icon: Circle,
    description:
      "Experience the universe like never before with our planetarium show and stunning visuals.",
  },
  {
    title: "AR/VR Workshops",
    icon: Headphones,
    description:
      "Dive into Augmented and Virtual Reality with hands-on projects and experiences.",
  },
  {
    title: "3D Printing Workshops",
    icon: Printer,
    description:
      "Learn the fundamentals of 3D printing and create your own designs from concept to print.",
  },
  {
    title: "Mini Robotics Challenges",
    icon: Bot,
    description:
      "Participate in exciting robotics challenges that encourage teamwork and creativity.",
  },
];

const supportPrograms = [
  {
    title: "Students Training Programs",
    icon: Users,
    description:
      "We provide training to students on the latest technologies through various interesting methodologies, by which students are able to lead real-life problems.",
  },
  {
    title: "Teachers Training Programs",
    icon: GraduationCap,
    description:
      "We train school teachers to integrate learning and innovation in regular classroom sessions. Our programs have helped teachers to make their class more interesting and informative.",
  },
  {
    title: "Project Support by Industry Experts",
    icon: BookOpen,
    description:
      "Regular technical sessions are provided to students and teachers for exposure to improved methodologies, industry experts visit schools to connect education to industry.",
  },
  {
    title: "Assistance, Assessment & Support",
    icon: ClipboardList,
    description:
      "Our dedicated team supports in the lab execution. We also help schools by using our data-driven process to easily review and document their progress periodically.",
  },
];

const WorkshopCard = ({ item }) => {
  const Icon = item.icon;

  return (
    <div className="rounded-[12px] border border-[#e6eaf2] bg-white px-4 py-3.5 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_6px_18px_rgba(0,0,0,0.07)]">
      <div className="mb-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#fff3e9] text-[#ff7418]">
        <Icon size={14} strokeWidth={2} />
      </div>

      <h3 className="text-body font-semibold leading-[1.25] text-[#17223b]">
        {item.title}
      </h3>

      <p className="
                    text-[#73819a]
                    text-[15px] md:text-[16px] lg:text-[15px]
                    leading-[1.5]
                    mt-[8px]
                  ">        {item.description}
      </p>
    </div>
  );
};

const SupportCard = ({ item }) => {
  const Icon = item.icon;

  return (
    <div className="rounded-[12px] border border-[#e5eaf3] bg-[#f8faff] px-4 py-3.5 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_6px_18px_rgba(0,0,0,0.07)]">
      <div className="mb-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#fff3e9] text-[#ff7418]">
        <Icon size={14} strokeWidth={2} />
      </div>

      <h3 className="text-body font-semibold leading-[1.25] text-[#17223b]">
        {item.title}
      </h3>

      <p className="
                    text-[#73819a]
                    text-[15px] md:text-[16px] lg:text-[15px]
                    leading-[1.5]
                    mt-[8px]
                  ">        {item.description}
      </p>
    </div>
  );
};

const Workshop = () => {
  return (
    <section className="w-full bg-[#f5f7fb]">

      <div className="p-common p-top p-bottom pt-header xl-screen-padding">
        <div>
          <div className="mb-6">
            <div className="text-small uppercase tracking-[1.5px] text-[#ff7818] font-semibold mb-3"   >
              Part B
            </div>

            <h2 className="text-[#202238] text-[22px] md:text-[24px] lg:text-[28px] font-bold leading-tight">
              Short-term Workshops & Camps
            </h2>

            <p className="mx-auto mt-3 text-body leading-[1.5] text-[#7a88a4]">
              STEMx short term Workshops & Camps at schools — Grade 1 to 12
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {workshops.map((item) => (
              <WorkshopCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </div>
      <div className="bg-white p-common xl-screen-padding p-bottom">
        <div >
          <div className="mb-8 text-center p-common p-top pt-header">
            <div className="mb-1 text-small font-semibold uppercase tracking-[0.15em] text-[#ff7418]">
              After Setup
            </div>

            <h2 className="text-[22px] md:text-[24px] lg:text-[28px] font-bold leading-[1.15] text-[#17223b]">
              Comprehensive Training & Support
            </h2>

            <p className="mx-auto mt-2 max-w-[600px] text-body leading-[1.6] text-slate-400">
              We don't just set up labs — we stay committed to your success
              with ongoing training, expert visits and assessments.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {supportPrograms.map((item) => (
              <SupportCard key={item.title} item={item} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Workshop;