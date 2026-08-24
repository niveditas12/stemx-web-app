import React from "react";

const Stat = ({ value, label }) => {
  return (
    <div>
      <div className="text-[22px] font-bold leading-none text-[#ff7618]">
        {value}
      </div>

      <div className="mt-2 text-small text-slate-600">
        {label}
      </div>
    </div>
  );
};

const scrollToRequestDemo = () => {
  const element = document.getElementById('request-demo-section');
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
};

const PartnerBanner = () => {
  return (
    <section className="p-common xl-screen-padding pt-header p-bottom relative w-full min-h-screen-header bg-[#10234b] overflow-hidden">
      <div className="absolute right-[4px] top-0 h-[28px] w-[3px] bg-white/30 rounded-full">
        <div className="w-full h-[14px] bg-[#102650] rounded-full" />
      </div>

      <div className="mx-auto min-h-screen-header flex flex-col pt-[40px]">      
        <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_390px] gap-12 lg:gap-16 items-center">

          {/* LEFT CONTENT - Left se aayega */}
          <div className="text-white animate-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#ff7618] px-3 py-1 text-small font-semibold tracking-wide text-white">
              <span className="text-small">✦</span>
              CHANNEL PARTNER PROGRAM
            </div>
            <h1 className="
              text-white
              text-[28px]
              md:text-[36px]
              lg:text-[42px]
              xl:text-[48px]
              font-bold
              leading-[1.05]
              mt-4
            ">
              STEMx Channel
              <span className="block text-[#ff7618]">
                Partners
              </span>
            </h1>

            <p className="mt-5 max-w-[700px] text-body leading-[1.65] text-slate-200">
              A leading center for robotics, electronics, 3D printing, and drone technology.
            </p>

            <p className="mt-4 max-w-[600px] text-body leading-[1.65] text-slate-300">
              Join us in transforming the future of education with innovative STEM learning solutions for school students. Are you interested in starting your own business in the school market focused on robotics, AI, and STEM? With STEMx, your entrepreneurial journey becomes seamless, thanks to the comprehensive support we offer, along with low investment and promising returns on investment (ROI).
            </p>
            <div className="mt-7 flex flex-wrap gap-3">

              <button
                className="
                  inline-flex h-11 items-center justify-center
                  gap-2 rounded-md bg-[#ff7618]
                  px-6 text-btn font-semibold text-white
                  transition hover:bg-[#f56b0d]
                "
              >
                <span>♧</span>
                Partner with Us
              </button>

              <button
                onClick={scrollToRequestDemo}
                className="
                  inline-flex h-11 items-center justify-center
                  gap-2 rounded-md border border-slate-400
                  px-6 text-btn font-medium text-white
                  transition hover:border-white hover:bg-white/5
                "
              >
                <span>☎</span>
                Contact Us
              </button>

            </div>
          </div>

          {/* RIGHT CONTENT (Card) - Right se aayega */}
          <aside
            className="
              w-full max-w-[420px]
              justify-self-center rounded-xl
              bg-white p-10 text-[#10234b]
              shadow-xl lg:justify-self-end
              animate-right
            "
          >
            <p className="text-body font-semibold uppercase tracking-[0.16em] text-slate-400">
              Why partner with STEMx?
            </p>
            <div className="mt-7 grid grid-cols-2 gap-x-8 gap-y-8">
              <Stat value="55+" label="Active Partners" />
              <Stat value="Quick" label="ROI" />
              <Stat value="Low" label="Investment" />
              <Stat value="FutureProof" label="Business" />
            </div>

            <div className="mt-7 rounded-full bg-[#ff7618] px-4 py-2.5 text-center text-body font-medium text-white">
              Strong presence in Bangalore, India
            </div>

          </aside>

        </div>
      </div>
    </section>
  );
};

export default PartnerBanner;