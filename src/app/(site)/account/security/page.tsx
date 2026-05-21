import type { Metadata } from "next";
import { SecurityForm } from "./SecurityForm";

export const metadata: Metadata = { title: "Security" };

export default function AccountSecurityPage() {
  return (
    <div className="space-y-4">
      <h2 className="font-display text-xl text-[#F2F2F2]">Security</h2>
      <SecurityForm />
    </div>
  );
}
