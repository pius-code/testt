"use client";
import React, { useState } from "react";
// import Header from "@/components/header";
// import Image from "next/image";
// import { Bricolage_Grotesque } from "next/font/google";
// import Link from "next/link";
// import Sec2 from "@/components/sec2";
// import Sec3 from "@/components/sec3";
// import Faq from "@/components/Faq";
// import Footer from "@/components/footer";

// const bricolage = Bricolage_Grotesque({ subsets: ["latin"] });

// const Page = () => {
//   const [word, setWord] = useState("cliker");

//   const dome = () => {
//     setWord("I am now");
//   };

//   return (
//     <div className={`w-full min-h-screen ${bricolage.className} bg-white`}>
//       <Header />
//       {/* Hero Section */}
//       <section className="relative h-screen flex items-center justify-center">
//         {/* Background Image */}
//         <Image
//           src="/background2.jpg"
//           alt="Hero Background"
//           fill
//           className="object-cover"
//           priority
//         />

//         {/* Overlay */}
//         <div className="absolute inset-0 bg-black/50" />

//         {/* Content */}
//         <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto px-6 gap-6 pt-20">
//           {/* Headline */}
//           <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
//             Kick-Start Your Career With{" "}
//             <span className="text-[#00A8E8]">Real Opportunities</span>
//           </h1>

//           {/* Subtitle */}
//           <p className="text-white/60 text-lg leading-relaxed">
//             Skip the hustle, let&apos;s find a place for you. Paid internships?,
//             part-time jobs? we got you covered, just relax.
//           </p>

//           {/* CTAs */}
//           <div className="flex flex-col flex-wrap justify-center gap-4">
//             <Link
//               href="/apply"
//               className="bg-[#00A8E8] hover:bg-[#0096d4] text-white px-10 py-5 rounded-xl font-semibold text-sm active:scale-95 transition-all duration-300"
//             >
//               Start Application →
//             </Link>
//             <Link
//               href="/track"
//               className="border border-white/30 hover:bg-white/10  text-white px-10 py-5 rounded-xl text-sm active:scale-95 transition-all duration-300"
//             >
//               Track Application
//             </Link>
//           </div>
//         </div>
//       </section>
//       <Sec2 />
//       <Sec3 />
//       <Faq />

//       <button
//         className=" text-white text-sm px-3 py-2 rounded-lg border
//       border-white/20 bg-red-200 z-100"
//         onClick={dome}
//         aria-label="Toggle menu"
//       >
//         {word}
//       </button>
//       <Footer />
//     </div>
//   );
// };

// export default Page;

const Page = () => {
  const [word, setWord] = useState("cliker");

  const dome = () => {
    setWord("I am now");
  };
  return (
    <div>
      <button
        className=" text-white text-sm px-3 py-2 rounded-lg border
      border-white/20 bg-red-200 "
        onClick={dome}
        onTouchEnd={(e) => {
          e.stopPropagation();
          dome();
        }}
        aria-label="Toggle menu"
      >
        {word}
      </button>
    </div>
  );
};

export default Page;
