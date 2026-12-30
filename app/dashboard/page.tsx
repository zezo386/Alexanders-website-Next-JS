export const instant = false;

import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { checkVerified, generateQRCode, getRole, checkMissingSignup } from "./action";
import VirtualId from "./_components/VirtualID";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const { user } = session;

  const needSignup = await checkMissingSignup(user);

  if (needSignup){
    redirect("/signup")
  }

  const verified = await checkVerified(user);

  const role = await getRole(user) || "User";

  const qrcode = await generateQRCode(user) || "/qr_error.png";

  return (
    verified ? (
    <main className="w-full h-full">
      <VirtualId user={user} role={role} qrcode={qrcode} />
    </main>
  ) :
  (
  <div className="flex flex-col">
    <h1 className="text-2xl font-bold">Account Not Verified</h1>
    <p className="mt-4 text-lg">
      Your account is not verified yet. Please wait for the admin to verify your account.
    </p>
  </div>
  ));
}