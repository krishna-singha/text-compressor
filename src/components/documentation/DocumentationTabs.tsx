"use client";

import { useState } from "react";
import TabNavigation from "@/components/documentation/TabNavigation";
import OverviewSection from "./OverviewSection";
import CompressionSection from "./CompressionSection";
import DecompressionSection from "./DecompressionSection";
import AlgorithmSection from "./AlgorithmSection";

export default function DocumentationTabs() {
  const [activeTab, setActiveTab] = useState<"overview" | "compress" | "decompress" | "algorithm">("overview");

  return (
    <div className="w-full">
      <div className="overflow-x-auto">
        <div className="flex w-max mx-auto gap-4 sm:gap-6 px-2 sm:px-0">
          <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
        </div>
      </div>

      {/* Tab Content */}
      <div className="mt-6 sm:mt-8">
        <div className="w-full max-w-6xl mx-auto px-2 sm:px-0">
          {activeTab === "overview" && <OverviewSection />}
          {activeTab === "compress" && <CompressionSection />}
          {activeTab === "decompress" && <DecompressionSection />}
          {activeTab === "algorithm" && <AlgorithmSection />}
        </div>
      </div>
    </div>
  );
}
