import Scanner from "./_components/scanner";
import { getEvents } from "./action";

export const instant = false;

export default async function AttendanceScannerPage() {
    
    const events = await getEvents();

    return (
        <div className="w-full h-full">
            <Scanner events={events} />
        </div>
    )
}