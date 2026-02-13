import React from "react";
import Image from "next/image";

const HeroSection = () => {
  return (
    <section className="relative w-full min-h-screen bg-[#FFFBF5] flex items-center justify-center p-4 md:p-10 2xl:p-20 overflow-hidden">
      <div className=" w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 2xl:gap-20 items-center">
        {/* Left Column: Image with Arch Shape */}
        <div className="w-full flex justify-center md:justify-end">
          <div className="relative w-full  aspect-3/4">
            {/* The Arch Shape Container */}
            <div className="w-full h-full relative overflow-hidden rounded-t-[500px] rounded-b-lg shadow-sm">
              <Image
                src="/Hero.webp"
                alt="Woman holding flowers"
                fill
                priority
                className="object-cover hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Text Content */}
        <div className="flex flex-col justify-center items-center md:items-start text-center md:text-left space-y-8">
          {/* Hero Text with Background Clip */}
          <h1 className="font-gopher text-5xl md:text-6xl lg:text-7xl 2xl:text-[5.5rem] leading-[1.1] tracking-tight font-bold">
            <span className="bg-clip-text text-transparent bg-[#1A3A1A]">
              Live your life
            </span>
            <br />
            <span className="bg-clip-text text-transparent bg-[#1A3A1A]">
              in full bloom
            </span>
          </h1>

          <p className="font-gopher text-lg md:text-xl text-[#4A5A4A] max-w-md">
            Therapy for Adults in Minneapolis, MN.
          </p>

          <button className="group flex items-center gap-3 px-8 py-4 border border-[#Beb6a6] hover:border-[#1A3A1A] transition-all duration-300 rounded-sm">
            <span className="font-gopher text-sm font-semibold tracking-widest uppercase text-[#1A3A1A]">
              Connect with me
            </span>
            <span className="text-[#1A3A1A] group-hover:translate-x-1 transition-transform">
              &rarr;
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
