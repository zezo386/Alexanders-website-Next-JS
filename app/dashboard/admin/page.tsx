"use server";

import AddEventForm from "./_components/AddEventForm";
import UsersList from "./_components/UsersList";
import EventsList from "./_components/EventsList";
import PendingUsersList from "./_components/PendingUsers";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { getRole } from "../action";
import { getEvents, getPendingUsers, getUsers } from "./action";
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

    const events = await getEvents();

    const users = await getUsers();

    const pendingUsers = await getPendingUsers();

    return (
        <div className="grid grid-cols-3 gap-8 items-center mx-20 my-20">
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
                <UsersList users={users} />
            </div>
            <div>
                <h1 className="text-2xl">
                    Attendance Scanner
                </h1>
                <Link href="/dashboard/admin/attendanceScanner">Scan here</Link>
            </div>
            <div>
                <h1 className="text-2xl">
                    Events list
                </h1>
                <EventsList events={events} />
            </div>
            <div>
                <h1>
                    Pending users
                </h1>
                <PendingUsersList pendingUsers={pendingUsers} />
            </div>
        </div>
    )
}