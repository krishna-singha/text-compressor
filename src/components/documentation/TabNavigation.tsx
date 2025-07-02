"use client";

import { FiBook, FiCode, FiInfo, FiUnlock } from 'react-icons/fi';

interface Tab {
  id: "overview" | "compress" | "decompress" | "algorithm";
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface TabNavigationProps {
  activeTab: "overview" | "compress" | "decompress" | "algorithm";
  onTabChange: (tab: "overview" | "compress" | "decompress" | "algorithm") => void;
}

export default function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
  const tabs: Tab[] = [
    { id: "overview", label: "Overview", icon: FiInfo },
    { id: "compress", label: "Compression", icon: FiCode },
    { id: "decompress", label: "Decompression", icon: FiUnlock },
    { id: "algorithm", label: "Algorithm", icon: FiBook },
  ];

  return (
    <div className="flex justify-center mb-12">
      <div className="flex flex-wrap gap-2 p-2 bg-background-secondary rounded-xl border border-border-light" role="tablist">
        {tabs.map((tab) => {
          const IconComponent = tab.icon;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`cursor-pointer relative px-6 py-3 rounded-lg transition-all duration-300 flex items-center space-x-2 ${activeTab === tab.id
                  ? "text-text-primary bg-background-tertiary shadow-md"
                  : "text-text-tertiary hover:text-text-primary hover:bg-background-quaternary"
                }`}
            >
              <IconComponent className="w-4 h-4" />
              <span className="font-medium">{tab.label}</span>
              {activeTab === tab.id && (
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 rounded-lg border border-emerald-500/20" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
