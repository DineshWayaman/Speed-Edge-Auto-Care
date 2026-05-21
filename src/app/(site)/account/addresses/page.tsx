import type { Metadata } from "next";
import { auth } from "@/auth";
import { db } from "@/lib/server/db";
import { AddressesClient } from "./AddressesClient";

export const metadata: Metadata = { title: "My Addresses" };

export default async function AccountAddressesPage() {
  const session = await auth();

  const addresses = await db.address.findMany({
    where: { userId: session!.user.id },
    orderBy: [{ isDefault: "desc" }, { createdAt: "desc" }],
  });

  return (
    <div className="space-y-4">
      <h2 className="font-display text-xl text-[#F2F2F2]">Saved Addresses</h2>
      <AddressesClient addresses={addresses} />
    </div>
  );
}
