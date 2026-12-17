"use client";

import { useState } from "react";
import Reader from "next-qr-reader";

type Event = {
    name: string
    id: number
}

export default function Scanner({ events } : { events: Event[] }) {
    const [msg, setMsg] = useState("");
    const [scanning, setScanning] = useState(false);
    const [scanned, setScanned] = useState(false);
    const [event, setEvent] = useState(-1);

    const handleScan = async (result: string)=>{
        if (scanned) return;
        setScanned(true);
        setScanning(false);

        var userId = result;

        if (event == -1){
            setMsg("Please choose an event");
            setScanned(false);
            setScanning(true);
            return;
        }

        const response = await fetch("/api/attendance/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                userId,
                eventId: event
            })
        });

        const data = await response.json();
        setMsg(data.error ? data.error : data.message);
        setScanned(false);
    }


    return (
        <div className="w-full h-full justify-center items-center flex flex-col gap-12">
            {scanning ? (
                <div className="w-1/3 h-1/3">
                    <Reader onResult={handleScan} onError={(e)=>setScanning(false)}/>
                </div>
            ):
            (
            <div className="w-1/3 h-1/3">
                
            </div>)}
            <button onClick={(e)=>setScanning(!scanning)} className="text-2xl cursor-pointer">{scanning? "Stop Scanning":"Scan"}</button>
            <select onChange={(e)=>setEvent(parseInt(e.target.value))}>
                <option key={-1} value={-1}> Choose an event</option>
                {events.map((event)=>(
                <option key={event.id} value={event.id}>
                    {event.name}
                </option>
                ))}
            </select>
            <p className="text-xl">{msg}</p>
        </div>
    )
}