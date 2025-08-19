// import React from "react";
// import CTAButton from "./Button";
// import { TypeAnimation } from "react-type-animation";
// import { FaArrowRight } from "react-icons/fa";

// const CodeBlocks = ({
//   position,
//   heading,
//   subheading,
//   ctabtn1,
//   ctabtn2,
//   codeblock,
//   backgroundGradient,
//   codeColor,
// }) => {
//   return (
//     <div className={`flex ${position} my-20 justify-between flex-col lg:gap-10 gap-10`}>


//       {/* Section 1  */}
//       <div className="w-[100%] lg:w-[50%] flex flex-col gap-8">
//         {heading}

//         {/* Sub Heading */}
//         <div className="text-richblack-300 text-base font-bold w-[85%] -mt-3">
//           {subheading}
//         </div>

//         {/* Button Group */}
//         <div className="flex gap-7 mt-7">
//           <CTAButton active={ctabtn1.active} linkto={ctabtn1.link}>
//             <div className="flex items-center gap-2">
//               {ctabtn1.btnText}
//               <FaArrowRight />
//             </div>
//           </CTAButton>
//           <CTAButton active={ctabtn2.active} linkto={ctabtn2.link}>
//             {ctabtn2.btnText}
//           </CTAButton>
//         </div>
//       </div>

//       {/* Section 2 */}
//       <div className="h-fit code-border flex flex-row py-3 text-[10px] sm:text-sm leading-[18px] sm:leading-6 relative w-[100%] lg:w-[470px]">
//         {backgroundGradient}
//         {/* Indexing */}
//         <div className="text-center flex flex-col   w-[10%] select-none text-richblack-400 font-inter font-bold ">
//           <p>1</p>
//           <p>2</p>
//           <p>3</p>
//           <p>4</p>
//           <p>5</p>
//           <p>6</p>
//           <p>7</p>
//           <p>8</p>
//           <p>9</p>
//           <p>10</p>
//           <p>11</p>
//         </div>

//         {/* Codes */}
//         <div
//           className={`w-[90%] flex flex-col gap-2 font-bold font-mono ${codeColor} pr-1`}
//         >
//           <TypeAnimation
//             sequence={[codeblock, 1000, ""]}
//             cursor={true}
//             repeat={Infinity}
//             style={{
//               whiteSpace: "pre-line",
//               display: "block",
//             }}
//             omitDeletionAnimation={true}
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CodeBlocks;


import React, { useState, useRef } from "react";
import { TypeAnimation } from "react-type-animation";
import { FaArrowRight } from "react-icons/fa";
import CTAButton from './Button'
// const CTAButton = ({ children, active, linkto }) => {
//   return (
//     <button
//       className={`px-6 py-3 rounded-md font-medium transition-all duration-300 ${
//         active
//           ? "bg-purple-600 text-white hover:bg-purple-700"
//           : "bg-transparent border border-purple-400 text-purple-300 hover:text-white hover:border-purple-300"
//       }`}
//     >
//       {children}
//     </button>
//   );
// };

const CodeBlocks = ({
  position,
  heading,
  subheading,
  ctabtn1,
  ctabtn2,
  codeblock,
  codeColor,
}) => {

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const cardRef = useRef(null);

  // Calculate line numbers for code display
  const lineCount = codeblock.split('\n').length;
  const lineNumbers = Array.from({ length: lineCount }, (_, i) => i + 1);


  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Calculate rotation based on mouse position
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (centerY - y) / 20;
    const rotateY = (x - centerX) / 20;
    
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    
    setMousePosition({ x, y });
  };

  const resetCardPosition = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    setIsHovering(false);
  };

  return (
    <div className={`flex ${position} my-20 items-center flex-col lg:flex-row gap-16`}>
      {/* Content Section */}
      <div className="w-full lg:w-[45%] flex flex-col gap-6">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-white to-blue-50 bg-clip-text text-transparent">
          {heading}
        </h2>

        <p className="text-purple-100 text-lg">
          {subheading}
        </p>

        <div className="flex gap-4 mt-6">
          <CTAButton active={ctabtn1.active} linkto={ctabtn1.link}>
            <div className="flex items-center gap-2">
              {ctabtn1.btnText}
              <FaArrowRight />
            </div>
          </CTAButton>
          <CTAButton active={ctabtn2.active} linkto={ctabtn2.link}>
            {ctabtn2.btnText}
          </CTAButton>
        </div>
      </div>

      {/* Code Block Section */}
      <div className="w-full lg:w-[50%]">
        <div 
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={resetCardPosition}
          className="relative rounded-xl transition-all duration-300 ease-out bg-gray-900 bg-opacity-80"
          style={{ transformStyle: 'preserve-3d', transitionProperty: 'transform' }}
        >
          {/* Border that shows only on hover */}
          <div 
            className={`absolute inset-0 rounded-xl border-2 transition-opacity duration-300 ${
              isHovering ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ 
              borderColor: '#a855f7', // Purple-600
              transform: 'translateZ(2px)',
              boxShadow: isHovering ? '0 0 20px rgba(168, 85, 247, 0.4)' : 'none' 
            }}
          ></div>
          
       

          {/* Code Content */}
          <div className="p-6 flex">
            {/* Line numbers */}
            <div className="select-none text-right pr-4 text-purple-400 font-mono">
              {lineNumbers.map(num => (
                <div key={num} className="leading-7">{num}</div>
              ))}
            </div>
            
            {/* Code with TypeAnimation */}
            <div className={`pl-4 border-l-2 ${codeColor} font-mono w-full`}>
              <TypeAnimation
                sequence={[codeblock, 1000, ""]}
                cursor={true}
                repeat={Infinity}
                style={{
                  whiteSpace: "pre-line",
                  display: "block",
                  color: "#f0d8ff", // Light purple tint
                  lineHeight: "1.75rem"
                }}
                omitDeletionAnimation={true}
              />
            </div>
          </div>
          
          {/* Light effect that follows mouse */}
          {isHovering && (
            <div 
              className="absolute pointer-events-none rounded-xl opacity-70"
              style={{
                width: '200px',
                height: '200px',
                background: 'radial-gradient(circle, rgba(192, 132, 252, 0.2), transparent 70%)', // Purple glow
                left: mousePosition.x - 100,
                top: mousePosition.y - 100,
                transform: 'translateZ(20px)',
              }}
            ></div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CodeBlocks;