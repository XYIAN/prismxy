import React from "react";
import { Metadata } from "next";
import { PortfolioGallery } from "@/components";
import SampleNotice from "@/components/common/SampleNotice";

export const metadata: Metadata = {
  title: "Portfolio | Prismxy",
  description:
    "A sample portfolio gallery showing what a page built with Prismxy looks like.",
};

const PortfolioPage = () => {
  return (
    <main className="relative z-10">
      <div className="px-4 pt-8">
        <SampleNotice>
          These projects, descriptions and links are sample content for a fictional profile. The
          links are placeholders and may not lead anywhere.
        </SampleNotice>
      </div>
      <PortfolioGallery />
    </main>
  );
};

export default PortfolioPage;
