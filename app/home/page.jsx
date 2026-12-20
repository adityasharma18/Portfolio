import HeaderFive from "@/components/homes/headers/HeaderFive";
import HomeHero from "@/components/homes/hero/HomeHero";
import React from "react";

export const metadata = {
  title: "Home || Aditya Sharma - AI/ML Engineer",
  description:
    "AI/ML Engineer | Computer vision for defence drone systems | Building end-to-end, production-ready AI applications.",
};

export default function Home2() {
  return (
    <>
      <div className="page-wrapper page-wrapper-2">
        <HeaderFive />
        <div className="mt-page-area z-index-3">
          <div className="container">
            <HomeHero />
          </div>
        </div>
      </div>
    </>
  );
}
