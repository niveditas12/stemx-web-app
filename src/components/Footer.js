import React from "react";
import { Link } from "react-router-dom";
import logo from '../assets/images/logo.png';

const Footer = () => {
  return (
    <footer className="p-common xl-screen-padding p-top p-bottom relative w-full bg-[#102650] text-white">
      <div className=" mx-auto">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.05fr_1.25fr_1.25fr_1fr] gap-8 lg:gap-12">
          <div>
            <Link to="/" className="inline-block">
              <img
                src={logo}
                alt="STEMx"
                className="w-[80px] md:w-[80px] h-auto object-contain"
              />
            </Link>

            <p className="text-body leading-[1.6] text-white/80 mt-2 max-w-[190px]">
              World-class STEM education powered by Japanese expertise,
              delivered across India.
            </p>

            <div className="mt-2 space-y-2">
              <p className="text-body text-white/80">
                +91 72599 81441
              </p>

              <p className="text-body text-white/80">
                +91 78160 90078
              </p>

              <a
                href="mailto:info@stemxindia.com"
                className="block text-body text-[#ff7818] hover:text-white transition"
              >
                info@stemxindia.com
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-[14px] md:text-[16px] font-semibold mb-4">
              Our Locations
            </h3>

            <div className="space-y-5">

              <div>
                <h4 className="text-[#ff7818] text-body font-medium">
                  STEMx India - Bangalore
                </h4>

                <p className="text-small text-white/75 leading-[1.5] mt-1 max-w-[190px]">
                  Ground Floor, Om Shakthi Temple Road,
                  Konadasapura, Near to Backgate of
                  Prerana International School,
                  Bangalore – 560049
                </p>
              </div>

              <div>
                <h4 className="text-[#ff7818] text-body font-medium">
                  STEMx India - Hyderabad
                </h4>

                <p className="text-small text-white/75 leading-[1.5] mt-1">
                  3-14/1, near Metro Piller No -789,
                  Bagh Ameer, Sumitra Nagar Colony,
                  Kukatpally, Hyderabad,
                  Telangana 500034
                </p>
              </div>

            </div>
          </div>
          <div className="lg:pt-[25px]">
            <div className="space-y-5">

              <div>
                <h4 className="text-[#ff7818] text-body font-medium">
                  STEMx India - Andhra Pradesh
                </h4>

                <p className="text-small text-white/75 leading-[1.5] mt-1 max-w-[195px]">
                  Ontillu krishna puram, deguva masapalli,
                  Talambedu cross,
                  Chittoor – 517001
                </p>
              </div>

              <div>
                <h4 className="text-[#ff7818] text-body font-medium">
                  STEMx India - Mumbai
                </h4>

                <p className="text-small text-white/75 leading-[1.5] mt-1 max-w-[205px]">
                  Vile Parle,
                  Mumbai – 400029
                </p>
              </div>
              <div>
                <h4 className="text-[#ff7818] text-body font-medium">
                  STEMx India - Gurugram
                </h4>

                <p className="text-small text-white/75 leading-[1.5] mt-1 max-w-[205px]">

                  [KTC Holdings-Japan]
                  Ocus Technopolis, Golf Course Road,
                  Sector 54, Gurugram 122002
                </p>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-[14px] md:text-[16px] font-semibold mb-4">
              Quick Links
            </h3>

            <div className="space-y-[7px]">

              <Link
                to="/product-downloads"
                className="flex items-center gap-1 text-small text-white/80 hover:text-[#ff7818] transition"
              >
                <span className="text-[#ff7818] text-small">
                  ↓
                </span>
                Product Downloads
              </Link>

              <Link
                to="/curriculum-downloads"
                className="flex items-center gap-1 text-small text-white/80 hover:text-[#ff7818] transition"
              >
                <span className="text-[#ff7818] text-small">
                  ↓
                </span>
                Curriculum Downloads
              </Link>

              <Link
                to="/privacy-policy"
                className="flex items-center gap-1 text-small text-white/80 hover:text-[#ff7818] transition"
              >
                <span className="text-[#ff7818] text-small">
                  ↓
                </span>
                Privacy Policy
              </Link>

            </div>
          </div>

        </div>

        <div className="border-t border-white/30 mt-7 pt-4 flex flex-col md:flex-row justify-between gap-3">

          <p className="text-small text-white/40">
            © STEM X India 2021. All Rights Reserved. Created by STEMx.
          </p>

          <p className="text-small text-white/40 text-left md:text-right">
            Disclaimer: Trademarks, logos displayed on this website are the registered and unregistered marks of their respective owners          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;