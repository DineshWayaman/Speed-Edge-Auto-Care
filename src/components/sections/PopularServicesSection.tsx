"use client";

import { useState } from "react";
import ServiceProductCard from "@/components/ui/ServiceProductCard";
import { SERVICES } from "@/lib/constants";

const TABS = [
  {
    label: "Maintenance",
    ids: ["maintenance", "inspection"],
  },
  {
    label: "Repairs",
    ids: ["repairs", "accident"],
  },
  {
    label: "AC & Cooling",
    ids: ["ac"],
  },
  {
    label: "Body & Paint",
    ids: ["paint"],
  },
  {
    label: "Detailing",
    ids: ["detailing", "alignment"],
  },
];

export default function PopularServicesSection() {
  const [activeTab, setActiveTab] = useState(0);

  const filtered = SERVICES.filter((s) => TABS[activeTab].ids.includes(s.id));

  return (
    <section className="bg-white section-py">
      <div className="container-base">
        {/* Header */}
        <div className="mb-8">
          <span className="section-label">Browse by Category</span>
          <h2 className="text-display font-bold text-gray-900">
            Popular <span className="text-[#DC2626]">Services</span>
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 mb-8 scrollbar-none">
          {TABS.map((tab, i) => (
            <button
              key={tab.label}
              onClick={() => setActiveTab(i)}
              className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeTab === i
                  ? "bg-[#DC2626] text-white shadow-sm"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
            {filtered.map((service) => {
              const globalIndex = SERVICES.findIndex((s) => s.id === service.id);
              return (
                <ServiceProductCard
                  key={service.id}
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  index={globalIndex}
                />
              );
            })}
          </div>
        ) : (
          <p className="text-gray-400 text-sm">No services in this category yet.</p>
        )}
      </div>
    </section>
  );
}
