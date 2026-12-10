import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { checkVerified } from "./action";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const { user } = session;

  const verified = await checkVerified(user);

  return (
    verified ? (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="mb-6 text-2xl font-bold">Dashboard</h1>

      <section className="mb-8 rounded-lg border p-4">
        <h2 className="mb-3 text-lg font-semibold">Session User</h2>
        <dl className="grid grid-cols-[120px_1fr] gap-2 text-sm">
          <dt className="font-medium text-gray-500">ID</dt>
          <dd className="break-all font-mono">{user.id}</dd>

          <dt className="font-medium text-gray-500">Name</dt>
          <dd>{user.name ?? "—"}</dd>

          <dt className="font-medium text-gray-500">Email</dt>
          <dd>{user.email ?? "—"}</dd>

          <dt className="font-medium text-gray-500">Image</dt>
          <dd>
            {user.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.image}
                alt="avatar"
                className="h-10 w-10 rounded-full"
              />
            ) : (
              "—"
            )}
          </dd>
        </dl>
      </section>

      <section className="rounded-lg border p-4">
        <h2 className="mb-3 text-lg font-semibold">Raw Session (JWT payload)</h2>
        <pre className="overflow-x-auto rounded bg-gray-100 p-3 text-xs">
          {JSON.stringify(session, null, 2)}
        </pre>
      </section>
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