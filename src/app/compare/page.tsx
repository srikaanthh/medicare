import type { Metadata } from "next";
import { CompareFlow } from "@/components/sections/compare-flow";

export const metadata: Metadata = {
  title: "Compare Healthcare Costs | MediSave",
  description: "Compare healthcare costs across countries. Find the best hospitals, doctors, flights, and accommodations for your medical needs.",
};

export default function ComparePage() {
  return (
    <main className="min-h-screen bg-[#F5F0EB] pt-24 pb-16">
      <CompareFlow />
    </main>
  );
}
