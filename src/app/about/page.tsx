import React from "react";
import { Metadata } from "next";
import { HeroSection, BadgeSection } from "@/components";
import SampleNotice from "@/components/common/SampleNotice";

export const metadata: Metadata = {
  title: "About | Prismxy",
  description:
    "A sample profile showing what a page built with Prismxy looks like.",
};

const AboutPage = () => {
  return (
    <main className="relative z-10">
      <div className="px-4 pt-8">
        <SampleNotice>
          Alex Chen is a fictional example profile. The name, bio, numbers and links on this page
          are made up to show what a Prismxy profile looks like.
        </SampleNotice>
      </div>
      <HeroSection />
      <BadgeSection />
    </main>
  );
};

export default AboutPage;
