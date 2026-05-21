import type { Metadata } from "next";
import { auth } from "@/auth";
import { db } from "@/lib/server/db";
import { ProfileForm } from "./ProfileForm";

export const metadata: Metadata = { title: "Edit Profile" };

export default async function AccountProfilePage() {
  const session = await auth();

  const user = await db.user.findUnique({
    where: { id: session!.user.id },
    select: { name: true, email: true, whatsapp: true, phone: true },
  });

  return (
    <div className="space-y-4">
      <h2 className="font-display text-xl text-[#F2F2F2]">Edit Profile</h2>
      <ProfileForm user={user!} />
    </div>
  );
}
