import React, { useEffect, useRef, useState } from "react";
import {
    Star,
    Users,
    Clock,
    Target,
    HeartHandshake,
    Globe2,
    Smile,
    Search,
    Lightbulb,
    Trophy,
    Award,
    Cpu,
    Grid2X2,
    Box,
    GraduationCap,
    Building2,
} from "lucide-react";

import robot2 from '../assets/images/robot10.jpg';
import robot3 from '../assets/images/robot3.jpg';
import robot4 from '../assets/images/robot1.jpg';
import robot5 from '../assets/images/robot9.jpg';
import robot6 from '../assets/images/robot4.jpg';
import robot7 from '../assets/images/robot2.jpg';
import robot8 from '../assets/images/robot7.jpg';
import robot9 from '../assets/images/robot5.jpg';
import robot10 from '../assets/images/robot6.jpg';
import robot11 from '../assets/images/robot8.jpg';

const PointSystem = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [isCoreVisible, setIsCoreVisible] = useState(false);
    const [isRewardVisible, setIsRewardVisible] = useState(false);
    const [isKitVisible, setIsKitVisible] = useState(false);
    const [isGlimpseVisible, setIsGlimpseVisible] = useState(false);
    
    const sectionRef = useRef(null);
    const coreRef = useRef(null);
    const rewardRef = useRef(null);
    const kitRef = useRef(null);
    const glimpseRef = useRef(null);

    // For Point System Section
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

    // For Core Values Section
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsCoreVisible(true);
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: "0px 0px -50px 0px",
            }
        );

        if (coreRef.current) {
            observer.observe(coreRef.current);
        }

        return () => {
            if (coreRef.current) {
                observer.unobserve(coreRef.current);
            }
        };
    }, []);

    // For Reward Section
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsRewardVisible(true);
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: "0px 0px -50px 0px",
            }
        );

        if (rewardRef.current) {
            observer.observe(rewardRef.current);
        }

        return () => {
            if (rewardRef.current) {
                observer.unobserve(rewardRef.current);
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

    // For Glimpse Section
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsGlimpseVisible(true);
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: "0px 0px -50px 0px",
            }
        );

        if (glimpseRef.current) {
            observer.observe(glimpseRef.current);
        }

        return () => {
            if (glimpseRef.current) {
                observer.unobserve(glimpseRef.current);
            }
        };
    }, []);

    const categories = [
        {
            title: "Robo Game",
            points: "120 Points",
            color: "#ff761b",
            bullets: [
                "Arduino bot and hardware to be only used",
                "Students design and build their own robot to solve the Robo game",
                "4 missions to be completed in 60 seconds",
                "Robot will run completely autonomous – 6 by 4 feet mat",
                "No line following required",
            ],
        },
        {
            title: "Robo Coding",
            points: "70 Points",
            color: "#183b70",
            bullets: [
                "Learners can have the saved code in laptop/pc to report to judges",
                "Students should be familiar with logic, syntax, flowchart, type of code used",
                "Automate the robot in unique way – Block coding or Text coding",
            ],
        },
        {
            title: "Robo Engineering Design",
            points: "70 Points",
            color: "#119c8f",
            bullets: [
                "Structural Engineering of Robot",
                "Explain how the design helps to solve missions on the mat",
                "Explain the special add-ons on Robot",
                "Explain About Hardware of Robot",
            ],
        },
        {
            title: "Core Values",
            points: "20 Points",
            color: "#11254d",
            color2: "#ff761b",
            bullets: [
                "Behaviour, Helping others, Teamwork, Collaboration, Fun on all 3 days",
                "Students will be assessed on core values from competition training through both competition days",
            ],
        },
    ];

    const values = [
        {
            icon: Users,
            title: "Teamwork",
            description: "We are stronger when we work together",
        },
        {
            icon: HeartHandshake,
            title: "Inclusion",
            description: "We respect each other and embrace our differences",
        },
        {
            icon: Globe2,
            title: "Impact",
            description: "We apply what we learn to improve our world",
        },
        {
            icon: Smile,
            title: "Fun",
            description: "We enjoy and celebrate what we do",
        },
        {
            icon: Search,
            title: "Discovery",
            description: "We explore new skills and ideas",
        },
        {
            icon: Lightbulb,
            title: "Innovation",
            description: "We use creativity and persistence to solve problems",
        },
    ];

    const recognitionCategories = [
        {
            title: "Overall Champions",
            items: ["Trophy", "Medals", "Certificate"],
        },
        {
            title: "Robo Game",
            items: ["Trophy", "Medals", "Certificate"],
        },
        {
            title: "Engineering Design",
            items: ["Trophy", "Medals", "Certificate"],
        },
        {
            title: "Robo Coding",
            items: ["Trophy", "Medals", "Certificate"],
        },
    ];

    const features = [
        {
            icon: Cpu,
            title: "IRL Robotics Kit",
            description:
                "Complete autonomous robotics kit designed exclusively for IRL competition.",
        },
        {
            icon: Grid2X2,
            title: "4 ft × 6 ft IRL Competition Mat",
            description:
                "Official IRL competition mat for practice and event day.",
        },
        {
            icon: Box,
            title: "IRL Brick Set",
            description:
                "Mission model construction brick set for the mat.",
        },
        {
            icon: GraduationCap,
            title: "STEM Engineer Training",
            description:
                "2 to 3 months of dedicated STEM engineer training post registration.",
        },
    ];

    const glimpseImages = [
        robot2, robot3, robot4, robot5,
        robot6, robot7, robot8, robot9
    ];

    return (
        <>
            {/* POINT SYSTEM SECTION */}
            <section ref={sectionRef} className="w-full p-common xl-screen-padding pt-header p-bottom bg-[#f7f9fd] overflow-hidden">
                <div className="">
                    <div className={`text-center transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        <p className="mb-3 text-small font-semibold uppercase tracking-[1.5px] text-[#ff7518]">
                            SCORING
                        </p>
                        <h1 className="text-[22px] md:text-[24px] lg:text-[28px] font-bold leading-none text-[#20263a]">
                            Point System
                        </h1>
                    </div>

                    <div className={`mt-[21px] flex items-center justify-between flex-wrap gap-3 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '0.1s' }}>
                        <div className="flex items-center gap-[8px]">
                            <button className="rounded-full bg-[#ff761b] px-[16px] py-[8px] text-[16px] font-medium text-white">
                                Junior Category
                            </button>
                            <button className="rounded-full border border-[#e3e8f0] bg-white px-[16px] py-[8px] text-[16px] text-[#8390a5]">
                                Senior Category
                            </button>
                        </div>
                        <div className="flex items-center gap-[10px] rounded-[15px] bg-[#fff3e9] px-[16px] py-[10px]">
                            <Star size={16} fill="none" className="text-[#ff761b]" />
                            <div>
                                <p className="text-[16px] font-semibold text-[#202438]">
                                    AGE: Grade 3–5
                                </p>
                                <p className="mt-[1px] text-[11px] text-[#8993a7]">
                                    THEME: FOOD FOR ALL — 280 Total Points
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-[20px] grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
                        {categories.map((category, index) => (
                            <div
                                key={index}
                                className={`
                                    overflow-hidden rounded-[16px] border border-[#e1e6ed] bg-white
                                    transition-all duration-500 ease-out
                                    ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
                                `}
                                style={{ transitionDelay: `${index * 0.08 + 0.2}s` }}
                            >
                                <div
                                    className="relative px-[14px] pb-[20px] pt-[20px] min-h-[80px]"
                                    style={{ backgroundColor: category.color }}
                                >
                                    <h3 className="text-[16px] font-semibold leading-[20px] text-white">
                                        {category.title}
                                    </h3>
                                    <span className="absolute bottom-2 left-[14px] rounded-full bg-white px-[10px] py-[3px] text-[14px] font-semibold text-[#ff761b] shadow-sm">
                                        {category.points}
                                    </span>
                                </div>
                                <div className="min-h-[120px] px-[14px] pb-[14px] pt-[24px]">
                                    <ul className="space-y-[8px]">
                                        {category.bullets.map((bullet, bulletIndex) => (
                                            <li
                                                key={bulletIndex}
                                                className="relative pl-[12px] text-[14px] leading-[16px] text-[#536078]"
                                            >
                                                <span className="absolute left-0 top-[5px] h-[5px] w-[5px] rounded-full bg-[#ff761b]" />
                                                {bullet}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <div className="border-t border-[#e1e6ed]" />

            {/* CORE VALUES SECTION */}
            <section ref={coreRef} className="w-full bg-white overflow-hidden">
                <div className="mx-auto p-common xl-screen-padding pt-header p-bottom">
                    <div className={`text-center transition-all duration-700 ease-out ${isCoreVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        <p className="mb-3 text-small font-semibold uppercase tracking-[1.5px] text-[#ff7518]">
                            IRL CORE VALUES
                        </p>
                        <h1 className="text-[22px] md:text-[24px] lg:text-[28px] font-bold leading-none text-[#20263a]">
                            Core Values in a Nutshell
                        </h1>
                        <p className="mx-auto mt-2 max-w-[600px] text-body leading-[1.6] text-slate-400">
                            Respecting each other, discovering new talents, working creatively
                            and persistently, applying what you have learned, and working
                            together with fun are the core values of INDIA ROBOTICS LEAGUE.
                        </p>
                    </div>

                    <div className="mt-[25px] grid grid-cols-1 gap-[12px] sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
                        {values.map((value, index) => {
                            const Icon = value.icon;
                            return (
                                <div
                                    key={index}
                                    className={`
                                        flex h-[150px] flex-col items-center rounded-[13px] border border-[#e1e7ef] bg-[#f8faff] px-[18px] py-[25px] text-center transition-all duration-300 hover:-translate-y-[2px] hover:border-[#ff761b] hover:shadow-sm
                                        transition-all duration-500 ease-out
                                        ${isCoreVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
                                    `}
                                    style={{ transitionDelay: `${index * 0.06 + 0.15}s` }}
                                >
                                    <div className="flex items-center justify-center rounded-full bg-[#fff2e8] p-2">
                                        <Icon size={18} strokeWidth={1.7} className="text-[#ff761b]" />
                                    </div>
                                    <h3 className="mt-[10px] text-[18px] font-bold text-[#202438]">
                                        {value.title}
                                    </h3>
                                    <p className="mt-[6px] text-[12px] leading-[16px] text-[#8190a8]">
                                        {value.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* REWARD SECTION */}
            <section ref={rewardRef} className="w-full bg-white overflow-hidden">
                <div className="mx-auto p-common xl-screen-padding p-top p-bottom">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.05fr]">
                        <div className={`rounded-[10px] bg-[#11254d] p-[20px] text-white transition-all duration-700 ease-out ${isRewardVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
                            <p className="text-[16px] font-semibold uppercase tracking-[0.7px] text-[#ff761b]">
                                Rewards & Recognition
                            </p>
                            <h2 className="mt-[5px] text-[24px] font-bold">
                                IRL Top Performer Prizes
                            </h2>
                            <div className="mt-[15px] flex items-center gap-[12px] rounded-[15px] bg-[#204478] px-[14px] py-[12px]">
                                <div className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-[#ff761b]">
                                    <Trophy size={18} className="text-white" strokeWidth={1.8} />
                                </div>
                                <div>
                                    <h3 className="text-[16px] font-semibold">
                                        Overall Champions – Seniors
                                    </h3>
                                    <p className="mt-[2px] text-[12px] text-[#d2dceb]">
                                        ₹50,000 worth Robotics Kits
                                    </p>
                                </div>
                            </div>
                            <div className="mt-[9px] flex items-center gap-[12px] rounded-[15px] bg-[#204478] px-[14px] py-[12px]">
                                <div className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-[#0d9c92]">
                                    <Award size={18} className="text-white" strokeWidth={1.8} />
                                </div>
                                <div>
                                    <h3 className="text-[16px] font-semibold">
                                        Overall Champions – Juniors
                                    </h3>
                                    <p className="mt-[2px] text-[12px] text-[#d2dceb]">
                                        ₹40,000 worth Robotics Kits
                                    </p>
                                </div>
                            </div>

                            <div className="mt-[18px] rounded-[15px] bg-white px-[14px] py-[14px]">
                                <p className="text-[14px] leading-[18px] text-[#273247]">
                                    All champions will be invited for an Industrial Visit to
                                    interact with Tech & R&D Teams and present their IRL project
                                    to corporates.
                                </p>
                            </div>
                        </div>

                        <div className={`transition-all duration-700 ease-out ${isRewardVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`} style={{ transitionDelay: '0.15s' }}>
                            <p className="text-[14px] font-semibold uppercase tracking-[0.7px] text-[#ff761b]">
                                FOR 1ST, 2ND & 3RD PLACE
                            </p>
                            <h2 className="mt-[4px] text-[24px] font-bold text-[#202438]">
                                Recognition Categories
                            </h2>

                            <div className="mt-[20px] grid grid-cols-1 gap-[12px] sm:grid-cols-2">
                                {recognitionCategories.map((category, index) => (
                                    <div
                                        key={index}
                                        className={`
                                            min-h-[120px] rounded-[14px] border border-[#dfe5ed] bg-[#f8faff] px-[14px] py-[14px]
                                            transition-all duration-500 ease-out
                                            ${isRewardVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
                                        `}
                                        style={{ transitionDelay: `${index * 0.08 + 0.2}s` }}
                                    >
                                        <div className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[#fff1e7]">
                                            <Award size={16} strokeWidth={1.7} className="text-[#ff761b]" />
                                        </div>
                                        <h3 className="mt-[15px] text-[16px] font-semibold text-[#202438]">
                                            {category.title}
                                        </h3>
                                        <ul className="mt-[8px] space-y-[4px]">
                                            {category.items.map((item) => (
                                                <li
                                                    key={item}
                                                    className="flex items-center gap-[6px] text-[12px] text-[#8290a6]"
                                                >
                                                    <span className="h-[4px] w-[4px] rounded-full bg-[#ff761b]" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>

                            <p className="mt-[10px] text-[14px] leading-[16px] text-[#8b96a8]">
                                *Teams that have not won will receive a participation certificate.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <div className="border-t border-[#e1e6ed]" />

            {/* KIT SECTION */}
            <section ref={kitRef} className="w-full bg-[#f7f9fd] overflow-hidden">
                <div className="mx-auto p-common xl-screen-padding pt-header p-bottom">
                    <div className={`transition-all duration-700 ease-out ${isKitVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        <p className="mb-3 text-small font-semibold uppercase tracking-[1.5px] text-[#ff7518]">
                            POST REGISTRATION
                        </p>
                        <h2 className="mt-[4px] text-[24px] font-bold text-[#202438]">
                            Team's receive IRL Kit & Training
                        </h2>
                        <p className="mt-[8px] text-[15px] text-[#7d8ba2]">
                            For 3 months* post registration — everything you need to compete.
                        </p>
                    </div>

                    <div className="mt-[17px] grid grid-cols-1 gap-[12px] sm:grid-cols-2 lg:grid-cols-4">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <div
                                    key={index}
                                    className={`
                                        flex min-h-[80px] items-start gap-[12px] rounded-[12px] border border-[#e1e7ef] bg-white px-[14px] py-[14px]
                                        transition-all duration-500 ease-out
                                        ${isKitVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
                                    `}
                                    style={{ transitionDelay: `${index * 0.08 + 0.15}s` }}
                                >
                                    <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full bg-[#fff1e7]">
                                        <Icon size={18} strokeWidth={1.8} className="text-[#ff761b]" />
                                    </div>
                                    <div className="min-w-0">
                                        <h3 className="text-[16px] font-bold text-[#273247]">
                                            {feature.title}
                                        </h3>
                                        <p className="mt-[8px] text-[14px] leading-[16px] text-[#8190a7]">
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className={`mt-[60px] transition-all duration-700 ease-out ${isKitVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`} style={{ transitionDelay: '0.3s' }}>
                        <h2 className="text-[24px] font-bold text-[#202438]">
                            IRL Demo Mats
                        </h2>

                        <div className="mt-[16px] grid grid-cols-1 gap-[14px] md:grid-cols-2">
                            <div className="overflow-hidden rounded-[11px] bg-white border border-[#e1e7ef]">
                                <div className="flex h-[32px] items-center bg-[#ff761b] px-[14px]">
                                    <span className="text-[14px] font-medium text-white">
                                        IRL Junior Category Demo Mat
                                    </span>
                                </div>
                                <div className="h-[250px] overflow-hidden">
                                    <img
                                        src={robot10}
                                        alt="IRL Junior Category Demo Mat"
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                            </div>

                            <div className="overflow-hidden rounded-[11px] bg-white border border-[#e1e7ef]">
                                <div className="flex h-[32px] items-center bg-[#193c70] px-[14px]">
                                    <span className="text-[14px] font-medium text-white">
                                        IRL Senior Category Demo Mat
                                    </span>
                                </div>
                                <div className="h-[250px] overflow-hidden">
                                    <img
                                        src={robot11}
                                        alt="IRL Senior Category Demo Mat"
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* GLIMPSE SECTION */}
            <section ref={glimpseRef} className="w-full bg-[#f7f9fd] overflow-hidden">
                <div className="mx-auto p-common xl-screen-padding pt-[20px] p-bottom">
                    <div className={`transition-all duration-700 ease-out ${isGlimpseVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        <h2 className="text-[24px] font-bold text-[#202438]">
                            Glimpses of IRL
                        </h2>
                    </div>

                    <div className="mt-[12px] grid grid-cols-2 gap-[8px] sm:grid-cols-4">
                        {glimpseImages.map((image, index) => (
                            <div
                                key={index}
                                className={`
                                    group h-[156px] overflow-hidden rounded-[12px] bg-gray-200
                                    transition-all duration-500 ease-out
                                    ${isGlimpseVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
                                `}
                                style={{ transitionDelay: `${index * 0.05 + 0.1}s` }}
                            >
                                <img
                                    src={image}
                                    alt={`Glimpses of IRL ${index + 1}`}
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                                />
                            </div>
                        ))}
                    </div>

                    <div className={`mt-[27px] transition-all duration-700 ease-out ${isGlimpseVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`} style={{ transitionDelay: '0.4s' }}>
                        <p className="text-center text-[12px] uppercase tracking-[1px] text-[#8793a8]">
                            IRL PARTNERS — PROUD TO COLLABORATE WITH 150+ EDUCATIONAL INSTITUTIONS
                        </p>

                        <div className="mt-[10px] flex flex-wrap justify-center gap-[9px]">
                            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                                <div
                                    key={item}
                                    className="flex h-[40px] w-[60px] items-center justify-center rounded-[9px] bg-[#eef3fb]"
                                >
                                    <Building2
                                        size={18}
                                        strokeWidth={1.5}
                                        className="text-[#65748d]"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default PointSystem;