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
    <>
      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      
      <div>
        {activeTab === "overview" && <OverviewSection />}
        {activeTab === "compress" && <CompressionSection />}
        {activeTab === "decompress" && <DecompressionSection />}
        {activeTab === "algorithm" && <AlgorithmSection />}
      </div>
    </>
  );
}
