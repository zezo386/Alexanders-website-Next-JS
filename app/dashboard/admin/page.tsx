import AddEventForm from "./_components/AddEventForm";
import UsersList from "./_components/UsersList";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { getRole } from "../action";
import Link from "next/link";

export default async function AdminDashboard(){

    const session = await auth();

    if (!session?.user) {
        redirect("/login");
    }
    
    const { user } = session;

    const role = await getRole(user);

    if (role != "admin"){
        redirect("/dashboard");
    }

    return (
        <div className="grid grid-cols-3 gap-8 items-center">
            <div className="items-center">
                <h1 className="text-2xl">
                    Create Event
                </h1>
                <AddEventForm userID={user.id!}/>
            </div>
            <div className="items-center">
                <h1 className="text-2xl">
                    Users list
                </h1>
                <UsersList />
            </div>
            <div>
                <h1 className="text-2xl">
                    Attendance Scanner
                </h1>
                <Link href="/dashboard/admin/attendanceScanner">Scan here</Link>
            </div>
        </div>
    )
}