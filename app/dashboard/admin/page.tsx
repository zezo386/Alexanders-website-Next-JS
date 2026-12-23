import AddEventForm from "./_components/AddEventForm";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { getRole } from "../action";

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
        <div className="flex flex-col gap-8 items-center">
            <h1 className="text-3xl">
                Create Event
            </h1>
            <AddEventForm userID={user.id!}/>
        </div>
    )
}