import React, { useRef, useEffect, useState } from "react";
import { Shield } from "lucide-react";

const navItems = [
  "1. Introduction",
  "2. Children's Privacy & COPPA",
  "3. Permissions & Data Collection",
  "4. Data Sharing & Third Parties",
  "5. Data Security",
  "6. Parental Rights",
  "7. Contact Us",
];

const sections = [
  "Introduction",
  "Children's Privacy & COPPA",
  "Permissions & Data Collection",
  "Data Sharing & Third Parties",
  "Data Security",
  "Parental Rights",
];

const compliance = [
  "COPPA Compliant",
  "Google Play Families Policy",
  "No PII Collected",
  "No Ads or Trackers",
];

function Icon({ type = "file" }) {
  const icons = {
    file: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
        <path
          d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M14 3.5V8h4"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M9 12h6M9 15h6"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
    shield: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
        <path
          d="M12 3.5 19 6v5.2c0 4.5-2.9 7.6-7 9.3-4.1-1.7-7-4.8-7-9.3V6l7-2.5Z"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="m9.5 12 1.7 1.7 3.5-3.7"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    lock: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
        <rect
          x="5"
          y="10"
          width="14"
          height="10"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M8 10V7a4 4 0 0 1 8 0v3"
          stroke="currentColor"
          strokeWidth="1.7"
        />
      </svg>
    ),
  };

  return icons[type] || icons.file;
}

function SectionIcon({ type }) {
  return (
    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-500">
      <Icon type={type} />
    </div>
  );
}

function InfoBox({ title, children }) {
  return (
    <div className="mb-2.5 rounded-xl border-slate-200/80 bg-slate-50/80 px-4 py-3">
      <div className="mb-1 text-body font-medium text-slate-800">{title}</div>
      <p className="text-small leading-[1.55] text-slate-500">{children}</p>
    </div>
  );
}

const PrivacyPolicy = () => {
  const [isHeroVisible, setIsHeroVisible] = useState(false);
  const [isSidebarVisible, setIsSidebarVisible] = useState(false);
  const [isSectionsVisible, setIsSectionsVisible] = useState(false);
  
  const heroRef = useRef(null);
  const sidebarRef = useRef(null);
  const sectionsRef = useRef(null);

  const sectionRefs = {
    introduction: useRef(null),
    children: useRef(null),
    permissions: useRef(null),
    sharing: useRef(null),
    security: useRef(null),
    parental: useRef(null),
    contact: useRef(null),
  };

  const sectionMap = {
    "Introduction": "introduction",
    "Children's Privacy & COPPA": "children",
    "Permissions & Data Collection": "permissions",
    "Data Sharing & Third Parties": "sharing",
    "Data Security": "security",
    "Parental Rights": "parental",
    "Contact Us": "contact",
  };

  const scrollToSection = (sectionName) => {
    const refKey = sectionMap[sectionName];
    if (refKey && sectionRefs[refKey].current) {
      sectionRefs[refKey].current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // Hero Section Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsHeroVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => {
      if (heroRef.current) {
        observer.unobserve(heroRef.current);
      }
    };
  }, []);

  // Sidebar Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsSidebarVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (sidebarRef.current) {
      observer.observe(sidebarRef.current);
    }

    return () => {
      if (sidebarRef.current) {
        observer.unobserve(sidebarRef.current);
      }
    };
  }, []);

  // Sections Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsSectionsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (sectionsRef.current) {
      observer.observe(sectionsRef.current);
    }

    return () => {
      if (sectionsRef.current) {
        observer.unobserve(sectionsRef.current);
      }
    };
  }, []);

  return (
    <div className="App overflow-hidden">
      <section className="relative w-full bg-[#10234b] overflow-hidden min-h-[120vh] md:min-h-[120vh] lg:min-h-[120vh]">
        {/* Hero/Header Section */}
        <div ref={heroRef} className="p-common pt-header pb-20 mx-auto">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            {/* LEFT CONTENT - Left se aayega */}
            <div 
              className={`
                transition-all duration-700 ease-out
                ${isHeroVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}
              `}
            >
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-md bg-[#ff941f] px-2.5 py-2 text-small font-bold uppercase tracking-wide text-white shadow-sm">
                <Shield size={14} className="text-white" />
                BUDDYx App Policy
              </div>

              <h1 className="text-[22px] md:text-[24px] lg:text-[28px] font-bold leading-tight tracking-tight text-white">
                Privacy Policy for BUDDYx
              </h1>

              <p className="mt-3 mb-8 max-w-[600px] text-body leading-[1.7] text-slate-200">
                We are committed to protecting student privacy and being transparent
                about data handling in our educational coding app.
              </p>
            </div>

            {/* RIGHT CONTENT (Date Card) - Right se aayega */}
            <div 
              className={`
                flex h-[100px] w-[150px] flex-col items-center justify-center rounded-[14px] bg-white shadow-md shrink-0 px-3 py-3
                transition-all duration-700 ease-out
                ${isHeroVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}
              `}
              style={{ transitionDelay: '0.15s' }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                className="mb-1 text-[#64748b]"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M16 3v4M8 3v4M3 10h18" />
              </svg>

              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-medium">
                Last Updated
              </span>

              <span className="mt-[2px] text-md font-semibold text-[#ff941f]">
                18 August 2026
              </span>
            </div>
          </div>
        </div>

        {/* NAVIGATION - No animation */}
        <nav className="border-slate-200 bg-[#f8fafc]">
          <div className="p-common mx-auto flex flex-wrap items-center gap-2 py-3">
            <span className="mr-2 mt-14 whitespace-nowrap text-small font-medium uppercase tracking-wider text-slate-400">
              Quick Navigation
            </span>

            <div className="flex flex-wrap gap-1.5">
              {navItems.map((item, index) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    const sectionName = item.replace(/^\d+\.\s*/, "");
                    scrollToSection(sectionName);
                  }}
                  className={`rounded-full px-4 py-2 text-small font-medium transition-colors ${
                    index === 0
                      ? "bg-[#173568] text-white"
                      : "bg-[#173568] text-white hover:bg-[#24477f]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </nav>

        {/* MAIN CONTENT */}
        <div className="bg-[#f8fafc]">
          <div className="grid grid-cols-10 gap-6 p-common py-6">
            {/* SIDEBAR - Left se aayega */}
            <aside 
              ref={sidebarRef}
              className={`
                col-span-3 sticky top-2 h-fit rounded-2xl border border-slate-200 bg-[#f7f9fc] p-4
                transition-all duration-700 ease-out
                ${isSidebarVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}
              `}
            >
              <div className="px-2 pb-2 text-small font-medium uppercase tracking-[0.08em] text-slate-400">
                Sections
              </div>

              <nav className="space-y-0.5">
                {sections.map((section, index) => (
                  <button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className={`flex h-[32px] w-full items-center gap-2 rounded-lg px-3 text-[12px] transition-colors hover:bg-[#214578]/10 ${
                      index === 0
                        ? "bg-[#214578] font-medium text-white hover:bg-[#214578]"
                        : "text-slate-500 hover:text-slate-700"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] ${
                        index === 0
                          ? "bg-orange-500 text-white"
                          : "text-slate-400"
                      }`}
                    >
                      {index + 1}
                    </span>
                    <span className="truncate">{section}</span>
                  </button>
                ))}
              </nav>

              <div className="my-4 border-t border-slate-200" />

              <div className="px-2 pb-2 text-small font-medium uppercase tracking-[0.08em] text-slate-400">
                Compliance
              </div>

              <div className="space-y-1.5">
                {compliance.map((item) => (
                  <div
                    key={item}
                    className="flex h-[32px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-small text-slate-600"
                  >
                    <svg
                      className="w-4 h-4 text-orange-500 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="whitespace-nowrap">{item}</span>
                  </div>
                ))}
              </div>
            </aside>

            {/* MAIN CONTENT SECTIONS - Right se aayenge with stagger */}
            <main 
              ref={sectionsRef}
              className="col-span-7 min-w-0 pb-10"
            >
              <section
                ref={sectionRefs.introduction}
                className={`
                  mb-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.02)] scroll-mt-20
                  transition-all duration-500 ease-out
                  ${isSectionsVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}
                `}
                style={{ transitionDelay: "0.05s" }}
              >
                <div className="flex gap-2.5">
                  <SectionIcon type="file" />
                  <div>
                    <h2 className="text-body font-semibold text-slate-800">
                      1. Introduction
                    </h2>
                    <p className="mt-3 text-small leading-[1.65] text-slate-500">
                      At StemX India, we are committed to protecting the privacy of our users, especially students and children. This Privacy
                      Policy explains how we handle information in the BUDDYx mobile application, which is designed as a block-based
                      coding companion for the PraniX Core microcontroller.
                    </p>
                  </div>
                </div>
              </section>

              <section
                ref={sectionRefs.children}
                className={`
                  mb-5 rounded-2xl border border-slate-200 bg-white p-4 scroll-mt-20
                  transition-all duration-500 ease-out
                  ${isSectionsVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}
                `}
                style={{ transitionDelay: "0.1s" }}
              >
                <div className="flex gap-2.5">
                  <SectionIcon type="shield" />
                  <div className="min-w-0 flex-1">
                    <h2 className="text-body font-semibold text-slate-800">
                      2. Children's Privacy & COPPA Compliance
                    </h2>
                    <p className="mt-3 text-small text-slate-500">
                      BUDDYx is designed for students in Grades 1–10.
                    </p>
                    <div className="mt-3">
                      <InfoBox title="No Personal Information">
                        We do not collect, store, or solicit any personally identifiable information (PII) from children, including names, email addresses, phone numbers, or physical addresses.
                      </InfoBox>
                      <InfoBox title="Compliance">
                        This app is developed in compliance with the Children's Online Privacy Protection Act (COPPA) and the Google Play Families Policy.
                      </InfoBox>
                    </div>
                  </div>
                </div>
              </section>

              <section
                ref={sectionRefs.permissions}
                className={`
                  mb-5 rounded-2xl border border-slate-200 bg-white p-4 scroll-mt-20
                  transition-all duration-500 ease-out
                  ${isSectionsVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}
                `}
                style={{ transitionDelay: "0.15s" }}
              >
                <div className="flex gap-2.5">
                  <SectionIcon type="lock" />
                  <div className="min-w-0 flex-1">
                    <h2 className="text-body font-semibold text-slate-800">
                      3. Permissions and Data Collection
                    </h2>
                    <p className="mt-3 text-small leading-[1.55] text-slate-500">
                      To provide the core functionality of the app, BUDDYX may
                      request the following permissions:
                    </p>
                    <div className="mt-3">
                      <InfoBox title="Approximate Location (Bluetooth/Wi-Fi Scanning)">
                        Android requires Approximate Location permission to scan for and connect to nearby Bluetooth or Wi-Fi devices. BUDDYx uses this permission strictly to discover and pair with your PraniX Core board.
                      </InfoBox>
                      <InfoBox title="Ephemeral Processing">
                        Location data is processed temporarily in real time for hardware discovery purposes only. This data is never stored on our servers or shared with third parties.
                      </InfoBox>
                      <InfoBox title="Device Information">
                        We may access limited, non-identifiable device information (such as operating system version) to ensure the coding blocks render correctly on your device.
                      </InfoBox>
                    </div>
                  </div>
                </div>
              </section>

              <section
                ref={sectionRefs.sharing}
                className={`
                  mb-5 rounded-2xl border border-slate-200 bg-white p-4 scroll-mt-20
                  transition-all duration-500 ease-out
                  ${isSectionsVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}
                `}
                style={{ transitionDelay: "0.2s" }}
              >
                <div className="flex gap-2.5">
                  <SectionIcon type="file" />
                  <div className="min-w-0 flex-1">
                    <h2 className="text-body font-semibold text-slate-800">
                      4. Data Sharing & Third Parties
                    </h2>
                    <div className="mt-3">
                      <InfoBox title="No Advertising">
                        BUDDYx contains no advertisements and does not use data for behavioral advertising.
                      </InfoBox>
                      <InfoBox title="No Third-Party Analytics">
                        We do not share user data with third-party analytics or marketing services.
                      </InfoBox>
                    </div>
                  </div>
                </div>
              </section>

              <section
                ref={sectionRefs.security}
                className={`
                  mb-5 rounded-2xl border border-slate-200 bg-white p-4 scroll-mt-20
                  transition-all duration-500 ease-out
                  ${isSectionsVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}
                `}
                style={{ transitionDelay: "0.25s" }}
              >
                <div className="flex gap-2.5">
                  <SectionIcon type="lock" />
                  <div className="min-w-0 flex-1">
                    <h2 className="text-body font-semibold text-slate-800">
                      5. Data Security
                    </h2>
                    <p className="mt-3 text-small leading-[1.65] text-slate-500">
                      We prioritize the security of your interaction with our hardware. All communication between the BUDDYx app and the PraniX Core board is encrypted during transmission.
                    </p>
                  </div>
                </div>
              </section>

              <section
                ref={sectionRefs.parental}
                className={`
                  mb-5 rounded-2xl border border-slate-200 bg-white p-4 scroll-mt-20
                  transition-all duration-500 ease-out
                  ${isSectionsVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}
                `}
                style={{ transitionDelay: "0.3s" }}
              >
                <div className="flex gap-2.5">
                  <SectionIcon type="shield" />
                  <div className="min-w-0 flex-1">
                    <h2 className="text-body font-semibold text-slate-800">
                      6. Parental Rights
                    </h2>
                    <p className="mt-3 text-small leading-[1.65] text-slate-500">
                      Parents have the right to inquire about the information accessed by the app. Since we do not store personal data on our servers, there is no account data to delete. However, app permissions can be managed and local app cache can be cleared through your device settings at any time.
                    </p>
                  </div>
                </div>
              </section>

              <section
                ref={sectionRefs.contact}
                className={`
                  mb-5 rounded-2xl border border-slate-200 bg-white p-4 scroll-mt-20
                  transition-all duration-500 ease-out
                  ${isSectionsVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}
                `}
                style={{ transitionDelay: "0.35s" }}
              >
                <div className="flex gap-2.5">
                  <SectionIcon type="file" />
                  <div className="min-w-0 flex-1">
                    <h2 className="text-body font-semibold text-slate-800">
                      7. Contact Us
                    </h2>
                    <p className="mt-3 text-small leading-[1.65] text-slate-500">
                      If you have any questions regarding this Privacy Policy or our privacy practices, please contact our Child Safety Point of Contact:
                    </p>
                    <div className="mt-3 rounded-xl bg-[#f7f9fc] px-4 py-3 border border-slate-200">
                      <p className="text-small font-medium text-slate-800">
                        STEMX India
                      </p>
                      <p className="text-small text-slate-500">
                        Email: info@stemxindia.com
                      </p>
                      <p className="text-small text-slate-500">
                        Website: https://edu.stemxindia.com/
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            </main>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;