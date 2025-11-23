import React from 'react';

/**
 * Props for the WatchImage component.
 * Note: In a real app, the image source would likely be a prop.
 */
interface WatchImageProps {
  time: string;
  date: string;
  isMain: boolean;
  colorClass: string;
  ringColorClass: string;
}

/**
 * A component representing a single digital watch display.
 * This is a highly simplified representation based purely on the image.
 */
const WatchImage: React.FC<WatchImageProps> = ({ time, date, isMain, colorClass, ringColorClass }) => {
  return (
    <div
      className={`relative inline-block rounded-3xl p-1.5 ${colorClass} shadow-2xl transition-transform duration-300 ease-out 
        ${isMain ? 'z-10 rotate-[-5deg] scale-105' : 'rotate-[10deg] scale-95 opacity-90'}`}
      style={{ width: '150px', height: '180px' }} // Fixed size for visual fidelity to the image
    >
      {/* Watch Screen/Bezel */}
      <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl bg-black p-2 text-white">
        {isMain ? (
          // Main Watch Display (Time & Date)
          <div className="text-center font-sans">
            <p className="text-xl font-medium tracking-tight text-white/90">{date}</p>
            <p className="text-6xl font-extrabold tracking-tighter" style={{ lineHeight: 1 }}>
              {time}
            </p>
            <p className="mt-2 text-sm font-light text-white/70">Digital Watch Mockup</p>
            <p className="mt-1 text-xs font-light text-white/50">Mockup</p>
          </div>
        ) : (
          // Secondary Watch Display (Steps/Metrics)
          <div className="flex flex-col items-center justify-center text-center font-sans">
            <p className="text-5xl font-extrabold text-white/90">02</p>
            <p className="text-5xl font-extrabold text-white/90">50</p>
            <div className="mt-2 h-14 w-14 rounded-full" style={{ background: `conic-gradient(${ringColorClass} 90deg, #1f2937 90deg)` }}>
              <div className="flex h-full w-full items-center justify-center rounded-full bg-black/50 text-xs">
                {/* Simplified rings and numbers */}
                <span className="text-white/60">300</span>
              </div>
            </div>
            <p className="mt-1 text-xs font-light text-white/50">Mockup</p>
          </div>
        )}
      </div>

      {/* Simplified Watch Crown/Button (Side) */}
      <div className="absolute right-0 top-1/3 h-5 w-1 translate-x-1/2 rounded-full bg-gray-500 shadow-inner"></div>
    </div>
  );
};


/**
 * The main Hero Section component.
 */
const HeroSection: React.FC = () => {
  // Define colors based on the image's appearance
  const heroBgColor = 'bg-[#183a54]'; // Dark teal/blue background

  return (
    <div className={`flex min-h-[500px] items-center justify-center p-8 lg:p-16 ${heroBgColor} font-sans`}>
      <div className="container mx-auto flex max-w-7xl flex-col items-center justify-between gap-12 lg:flex-row lg:gap-8">

        {/* --- Left Side: Text Content --- */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          {/* Subheading */}
          <p className="text-lg font-medium tracking-tight text-white/70">
            Starting from <span className="text-white font-bold">$40</span>
          </p>

          {/* Main Heading */}
          <h1 className="mt-2 max-w-lg text-6xl font-extrabold leading-none text-white md:text-7xl lg:text-8xl">
            The best watch <br /> Collection 2025
          </h1>

          {/* Offer Text */}
          <p className="mt-4 text-xl font-light tracking-tight text-white/80">
            Exclusive offer <span className="font-semibold text-red-400">10% off</span> this week.
          </p>

          {/* Shop Now Button */}
          <a
            href="#"
            className="mt-8 flex items-center rounded bg-white px-6 py-3 text-lg font-semibold text-[#183a54] shadow-lg transition-transform hover:scale-[1.03] hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-white/50"
          >
            Shop Now
            {/* Right arrow icon */}
            <svg
              className="ml-3 h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
            </svg>
          </a>
        </div>

        {/* --- Right Side: Watch Images --- */}
        <div className="relative flex h-80 w-80 items-center justify-center">
          {/* Secondary Watch (Greenish-Yellow Band) - positioned slightly behind and to the right/up */}
          <div className="absolute left-1/2 top-1/2 -translate-x-[40%] -translate-y-[40%]">
            <WatchImage
              time="02:50"
              date="300" // Placeholder for the small text in the graphic
              isMain={false}
              colorClass="bg-[#c8e2ae]" // Light Green/Yellow
              ringColorClass="#38bdf8" // Sky Blue for the ring
            />
          </div>

          {/* Main Watch (Light Blue Band) - positioned in front and slightly to the left/down */}
          <div className="absolute left-1/2 top-1/2 translate-x-[0%] translate-y-[0%]">
            <WatchImage
              time="09:30"
              date="MON 12"
              isMain={true}
              colorClass="bg-[#a7c1e5]" // Light Blue
              ringColorClass="" // Not used for the main watch
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;