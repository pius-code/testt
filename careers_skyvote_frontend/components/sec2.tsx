import React from "react";
import { Bricolage_Grotesque } from "next/font/google";
import ExpanderCards from "./expanderCards";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"] });

const Sec2 = () => {
  return (
    <section className="bg-white min-h-screen w-full">
      <h1
        className={`w-full ${bricolage.className} text-black text-5xl font-bold flex pt-24 pb-8 justify-center`}
      >
        What we offer?
      </h1>
      <ExpanderCards />
    </section>
  );
};

export default Sec2;
