import React, { useState, useEffect, useRef } from "react";
import {
  ClipboardList,
  BookOpen,
  School,
} from "lucide-react";

const benefits = [
  {
    icon: ClipboardList,
    title: "Personalised School Assessment",
    description:
      "We analyse your current setup and suggest the best STEM solution.",
  },
  {
    icon: BookOpen,
    title: "Curriculum Walkthrough",
    description:
      "See our NEP-aligned, Japanese-backed curriculum in action.",
  },
  {
    icon: School,
    title: "Lab Setup Consultation",
    description:
      "From space planning to equipment — we handle everything.",
  },
];

const programs = [
  "AI and Robotics Lab",
  "STEM Lab",
  "Maker Space Labs",
  "Japanese Exchange Program",
  "STEMx Impact Program",
];

const RequestDemo = () => {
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

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    designation: "",
    school: "",
    country: "",
    state: "",
    message: "",
    programs: [],
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === "checkbox") {
      setFormData((prev) => {
        const programs = prev.programs.includes(value)
          ? prev.programs.filter((p) => p !== value)
          : [...prev.programs, value];
        return { ...prev, programs };
      });
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    if (value.trim() !== "") {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone Number is required";
    if (!formData.designation) newErrors.designation = "Designation is required";
    if (!formData.school.trim()) newErrors.school = "School/Organisation is required";
    if (!formData.country.trim()) newErrors.country = "Country is required";
    if (!formData.state.trim()) newErrors.state = "State is required";
    if (formData.programs.length === 0) newErrors.programs = "Please select at least one program";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log("Form submitted:", formData);
      alert("Demo request submitted successfully!");
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        designation: "",
        school: "",
        country: "",
        state: "",
        message: "",
        programs: [],
      });
    }
  };

  const isFieldFilled = (name) => {
    if (name === "programs") return formData.programs.length > 0;
    return formData[name]?.trim() !== "";
  };

  return (
    <section 
      id="request-demo-section" 
      ref={sectionRef}
      className="p-common xl-screen-padding p-top p-bottom relative w-full bg-[#f7f9fc] overflow-hidden"
    >
      <div className="mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-[0.75fr_1.25fr] gap-8 lg:gap-12">
          
          {/* LEFT CONTENT - Left se aayega */}
          <div className="pt-1">
            {/* Badge */}
            <div className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
              <p className="text-small uppercase tracking-[1.4px] text-[#ff7818] font-semibold">
                Get Started
              </p>
            </div>

            {/* Title */}
            <h2 className={`text-[#202238] text-[22px] md:text-[24px] lg:text-[28px] font-bold leading-[1.15] mt-[5px] transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`} style={{ transitionDelay: '0.1s' }}>
              Request Your{" "}
              <span className="text-[#203f73]">
                Free
              </span>
              <br />
              <span className="text-[#203f73]">
                Demo Today
              </span>
            </h2>

            {/* Description */}
            <p className={`text-[#71809c] text-body leading-[1.55] mt-4 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`} style={{ transitionDelay: '0.2s' }}>
              See how STEMx transforms your school with a personalised demo.
              Our experts will walk you through the curriculum, hardware,
              and implementation plan.
            </p>

            {/* Benefits */}
            <div className="mt-7 space-y-[20px]">
              {benefits.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className={`
                      flex items-start gap-[20px] pt-[10px] first:pt-0
                      transition-all duration-500 ease-out
                      ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}
                    `}
                    style={{ transitionDelay: `${index * 0.1 + 0.3}s` }}
                  >
                    <div className="
                      w-[45px]
                      h-[45px] 
                      shrink-0
                      rounded-[10px]
                      bg-[#fff0e5]
                      flex
                      items-center
                      justify-center
                    ">
                      <Icon
                        size={20}
                        strokeWidth={1.6}
                        className="text-[#ff7818]"
                      />
                    </div>

                    <div>
                      <h3 className="text-[#202238] text-body font-semibold">
                        {item.title}
                      </h3>

                      <p className="text-[#8490a6] text-small leading-[1.4] mt-[3px]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT CONTENT - FORM - Right se aayega */}
          <form 
            onSubmit={handleSubmit} 
            className={`
              bg-white
              border border-[#e0e5ed]
              rounded-[14px]
              px-[24px]
              md:px-[28px]
              py-[24px]
              shadow-[0_2px_8px_rgba(30,50,80,0.03)]
              transition-all duration-700 ease-out
              ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}
            `}
            style={{ transitionDelay: '0.15s' }}
          >
            <h3 className="text-[#202238] text-[18px] md:text-[20px] font-semibold">
              Submit Demo Request
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[16px] gap-y-[14px] mt-5">

              <FormField
                label="Full Name"
                name="fullName"
                type="text"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                required
                error={errors.fullName}
                filled={isFieldFilled("fullName")}
              />

              <FormField
                label="Email"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
                error={errors.email}
                filled={isFieldFilled("email")}
              />

              <FormField
                label="Phone Number"
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                required
                error={errors.phone}
                filled={isFieldFilled("phone")}
              />

              <FormField
                label="Designation"
                name="designation"
                type="select"
                placeholder="Select designation"
                value={formData.designation}
                onChange={handleChange}
                required
                error={errors.designation}
                filled={isFieldFilled("designation")}
                options={[
                  "Chairman",
                  "Principal",
                  "Teacher",
                  "MD",
                  "Channel Partners"
                ]}
              />

              <FormField
                label="School / Organisation"
                name="school"
                type="text"
                placeholder="Enter school or organisation name"
                value={formData.school}
                onChange={handleChange}
                required
                error={errors.school}
                filled={isFieldFilled("school")}
              />

              <FormField
                label="Country"
                name="country"
                type="text"
                placeholder="Enter your country"
                value={formData.country}
                onChange={handleChange}
                required
                error={errors.country}
                filled={isFieldFilled("country")}
              />

              <FormField
                label="State"
                name="state"
                type="text"
                placeholder="Enter your state"
                value={formData.state}
                onChange={handleChange}
                required
                error={errors.state}
                filled={isFieldFilled("state")}
              />

            </div>

            <div className="mt-[14px]">
              <label className="block text-body text-[#71809c] mb-[10px]">
                Schedule demo for (check all that apply) *
              </label>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-[8px]">
                {programs.map((program, index) => (
                  <label
                    key={index}
                    className={`
                      h-[40px]
                      bg-[#f6f8fb]
                      border border-[#e1e6ee]
                      rounded-[5px]
                      px-[12px]
                      flex
                      items-center
                      gap-[8px]
                      cursor-pointer
                      transition-all
                      ${formData.programs.includes(program) ? 'border-[#ff7818] bg-[#fff0e5]' : ''}
                    `}
                  >
                    <input
                      type="checkbox"
                      name="programs"
                      value={program}
                      checked={formData.programs.includes(program)}
                      onChange={handleChange}
                      className="w-[14px] h-[14px] accent-[#ff7818]"
                    />
                    <span className="text-small text-[#4e5a70]">
                      {program}
                    </span>
                  </label>
                ))}
              </div>
              {errors.programs && (
                <p className="text-red-500 text-[11px] mt-1">{errors.programs}</p>
              )}
            </div>

            <div className="mt-[14px]">
              <label className="block text-small text-[#71809c] mb-[6px]">
                Your Message
              </label>
              <textarea
                name="message"
                rows={3}
                value={formData.message}
                onChange={handleChange}
                className="
                  w-full
                  resize-none
                  bg-[#f5f7fa]
                  border border-[#e1e6ee]
                  rounded-[5px]
                  outline-none
                  px-[14px]
                  py-[10px]
                  text-body
                  text-[#202238]
                  focus:border-[#ff7818]
                "
                placeholder="Enter your message here..."
              />
            </div>

            <button
              type="submit"
              className="
                w-full
                h-[40px]
                mt-[14px]
                rounded-[5px]
                bg-[#ff7818]
                hover:bg-[#ed6d10]
                text-white
                text-btn
                text-body
                transition-colors
              "
            >
              Submit Demo Request
            </button>

            <p className="text-center text-[12px] text-[#9aa4b6] mt-[8px]">
              For Schools & Channel Partners only
            </p>

          </form>

        </div>
      </div>
    </section>
  );
};


const FormField = ({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
  error = "",
  filled = false,
  options = [],
}) => {
  return (
    <div>
      <label className="block text-small text-[#71809c] mb-[5px]">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      <div className="relative">
        {type === "select" ? (
          <select
            name={name}
            value={value}
            onChange={onChange}
            className={`
              w-full
              h-[38px]
              appearance-none
              bg-[#f5f7fa]
              border
              rounded-[5px]
              outline-none
              px-[14px]
              py-[8px]
              text-small
              focus:border-[#ff7818]
              transition-all
              ${error ? 'border-red-500' : filled ? 'border-green-500 bg-[#f0faf0]' : 'border-[#e1e6ee]'}
            `}
          >
            <option value="">Select {label}</option>
            {options.map((option, index) => (
              <option key={index} value={option}>
                {option}
              </option>
            ))}
          </select>
        ) : (
          <input
            type={type}
            name={name}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className={`
              w-full
              h-[38px]
              bg-[#f5f7fa]
              border
              rounded-[5px]
              outline-none
              px-[14px]
              py-[8px]
              text-small
              text-[#202238]
              focus:border-[#ff7818]
              transition-all
              ${error ? 'border-red-500' : filled ? 'border-green-500 bg-[#f0faf0]' : 'border-[#e1e6ee]'}
            `}
          />
        )}

        {type === "select" && (
          <span className="absolute right-[12px] top-1/2 -translate-y-1/2 text-[#71809c] text-small pointer-events-none">
            ▾
          </span>
        )}

        {filled && !error && (
          <span className="absolute right-[12px] top-1/2 -translate-y-1/2 text-green-500 text-sm">
            ✓
          </span>
        )}
        {error && (
          <span className="absolute right-[12px] top-1/2 -translate-y-1/2 text-red-500 text-sm">
            ✗
          </span>
        )}
      </div>

      {error && (
        <p className="text-red-500 text-[11px] mt-1">{error}</p>
      )}
    </div>
  );
};

export default RequestDemo;