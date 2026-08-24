import React, { useState } from "react";
import { X, ChevronDown, Check } from "lucide-react";

const DemoPopup = ({ isOpen, onClose }) => {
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

  const programsList = [
    "AI and Robotics Lab",
    "STEM Lab",
    "Maker Space Labs",
    "Japanese Exchange Program",
    "STEMx Impact Program",
  ];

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

    if (value && value.trim() !== "") {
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
      console.log("Demo request submitted:", formData);
      alert("Demo request submitted successfully!");
      onClose();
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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#4d5669]/90 px-4 py-6">

      <div className="relative flex w-full max-w-[900px] max-h-[calc(100vh-8px)] overflow-hidden rounded-[11px] border border-white/70 bg-white shadow-2xl">
        <div className="flex w-[250px] shrink-0 flex-col bg-[#11254d] px-[22px] py-[22px] text-white">
          <div className="mb-[12px]">
            <span className="inline-flex items-center whitespace-nowrap gap-1 rounded-full bg-[#ff7818] px-[10px] py-[4px] text-[12px] font-medium uppercase tracking-wide">
              <span className="text-[14px]">♟</span>
              FOR SCHOOLS & PARTNERS
            </span>
          </div>

          <h2 className="text-[25px] font-bold leading-[19px] mt-4 tracking-wide">
            Transform Your
            <br />
            <span className="text-[#ff7818]">School's Future</span>
          </h2>

          <p className="mt-[10px] text-[15px] leading-[20px] text-[#d7deec]">
            World-class STEM education powered by international partnerships.
          </p>

          <div className="mt-[20px]">
            <p className="mb-[5px] text-[12px] uppercase tracking-[1px] text-[#71809c]">
              WHY CHOOSE STEMX?
            </p>

            <div className="space-y-[10px] mt-[16px]">
              {[
                "NEP 2020 aligned curriculum",
                "Partnership with Japanese education leader KTC Holdings",
                "240+ schools trust us across India",
                "STEM.org USA accredited programs",
                "Complete lab setup and training",
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-[4px]"
                >
                  <span className="mt-[5px] flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full bg-[#ff7818] text-[10px] font-bold text-white">
                    ✓
                  </span>

                  <span className="text-[13px] leading-[20px] text-[#e1e6ef] ml-1">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-auto pt-[12px]">
            <div className="flex h-[60px] flex-col items-center justify-center rounded-[12px] bg-[#ff7818]">
              <span className="text-[16px] font-bold leading-[16px]">
                240+
              </span>
              <span className="mt-[1px] text-[13px] text-white">
                Leading schools partnered
              </span>
            </div>
          </div>
        </div>

        <div className="relative flex min-w-0 flex-1 flex-col overflow-y-auto bg-white px-[22px] py-[22px]">
          <button
            onClick={onClose}
            className="absolute right-[14px] top-[14px] flex h-[24px] w-[24px] items-center justify-center rounded-full bg-[#f5f7fa] text-[#71809a] transition hover:bg-gray-200"
          >
            <X size={14} strokeWidth={2} />
          </button>
          <div className="pr-5">
            <h3 className="text-[20px] md:text-[21px] lg:text-[23px] font-bold text-[#202238]">
              Request your Demo Today
            </h3>

            <p className="mt-[4px] text-[14px] text-[#7a88a4]">
              Fill in your details and we'll get back to you shortly.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="mt-[14px]">
            <div className="grid grid-cols-2 gap-[12px]">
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
            </div>

            <div className="mt-[12px] grid grid-cols-2 gap-[12px]">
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
            </div>
            <div className="mt-[12px] grid grid-cols-[1.35fr_0.65fr_0.65fr] gap-[12px]">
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
              <label className="mb-[4px] block text-[14px] font-medium text-[#71809a]">
                Schedule demo for (check all that apply) *
              </label>

              <div className="grid grid-cols-2 gap-[6px]">
                {programsList.map((program) => (
                  <label
                    key={program}
                    className={`
                      flex h-[30px] items-center rounded-[3px] border px-[12px] py-[18px] text-left transition cursor-pointer
                      ${formData.programs.includes(program)
                        ? "border-[#ff7818] bg-[#15315e] text-white"
                        : "border-[#e2e7ef] bg-[#f6f8fb] text-[#273247] hover:border-[#ff7818]"
                      }
                    `}
                  >
                    <input
                      type="checkbox"
                      name="programs"
                      value={program}
                      checked={formData.programs.includes(program)}
                      onChange={handleChange}
                      className="hidden"
                    />
                    <span
                      className={`mr-[5px] flex h-[12px] w-[12px] shrink-0 items-center justify-center rounded-[2px] border ${formData.programs.includes(program)
                          ? "border-[#ff7818] bg-[#ff7818]"
                          : "border-[#e1e6ef] bg-white"
                        }`}
                    >
                      {formData.programs.includes(program) && (
                        <Check size={8} strokeWidth={3} className="text-white" />
                      )}
                    </span>
                    <span className="truncate text-[13px]">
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
              <label className="mb-[3px] block text-[14px] font-medium text-[#71809a]">
                Your Message
              </label>

              <textarea
                name="message"
                rows="2"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your requirements..."
                className="h-[48px] w-full resize-none rounded-[4px] border border-[#e2e7ef] bg-[#f5f7fa] px-[10px] py-[7px] text-[14px] outline-none transition focus:border-[#ff7818] focus:ring-1 focus:ring-[#ff7818]/20"
              />
            </div>
            <button
              type="submit"
              className="mt-[16px] h-[50px] w-full rounded-[4px] bg-[#ff7818] text-[14px] font-medium text-white transition hover:bg-[#ed6810]"
            >
              Submit Demo Request
            </button>
            <p className="mt-[6px] text-center text-[12px] text-[#7a88a4]">
              For Schools & Channel Partners only
            </p>
          </form>
        </div>
      </div>
    </div>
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
      <label className="mb-[4px] block text-[14px] font-semibold text-[#4d5669]">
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
              h-[42px] w-full appearance-none rounded-[4px] border px-[12px] text-[14px] text-[#202238] outline-none transition
              ${error
                ? "border-red-500 bg-[#f8f9fc]"
                : filled
                  ? "border-green-500 bg-[#f0faf0]"
                  : "border-[#d0d7e6] bg-[#f8f9fc]"
              }
              focus:border-[#ff7818] focus:ring-2 focus:ring-[#ff7818]/20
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
              h-[42px] w-full rounded-[4px] border px-[12px] text-[14px] text-[#202238] placeholder:text-[14px] placeholder:text-[#a8b5c9] outline-none transition
              ${error
                ? "border-red-500 bg-[#f8f9fc]"
                : filled
                  ? "border-green-500 bg-[#f0faf0]"
                  : "border-[#d0d7e6] bg-[#f8f9fc]"
              }
              focus:border-[#ff7818] focus:ring-2 focus:ring-[#ff7818]/20
            `}
          />
        )}

        {type === "select" && (
          <ChevronDown
            size={14}
            className="pointer-events-none absolute right-[10px] top-1/2 -translate-y-1/2 text-[#61728e]"
          />
        )}
        {filled && !error && (
          <span className="absolute right-[10px] top-1/2 -translate-y-1/2 text-green-500 text-sm">
            ✓
          </span>
        )}
        {error && (
          <span className="absolute right-[10px] top-1/2 -translate-y-1/2 text-red-500 text-sm">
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

export default DemoPopup;