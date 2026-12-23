"use client";

import { useState } from "react";

export default function AddEventForm({ userID }: { userID: string }){
    const [eventName, setEventName] = useState("");
    const [eventDate, setEventDate] = useState(()=>new Date().toISOString());
    const [msg, setMsg] = useState("");
    
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();

        if (!eventName || !eventDate){
            setMsg("please fill in all fields");
            return;
        }

        if ( Date.parse(eventDate) < Date.parse(Date()) ){
            setMsg("event date cannot be in the past");
            return;
        }

        const res = await fetch("/api/events/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: eventName,
                date: eventDate,
                adminId: userID
            })
        });

        const data = await res.json();

        if (res.ok){
            setMsg(data.message);
            return;
        }
        else {
            setMsg(data.error);
            return;
        }
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-6 items-center">
            <label className="text-2xl" htmlFor="name">
                Event Name
            </label>
            <input type="text" id="name" placeholder="Enter the new event name" value={eventName} onChange={(e)=>setEventName(e.target.value)}/>

            <label className="text-2xl" htmlFor="date">
                Event Date
            </label>
            <input type="date" id="date" value={eventDate} onChange={(e)=>setEventDate(e.target.value)} />

            <p>{msg}</p>

            <button className="text-2xl" type="submit">Create Event</button>
        </form>
    )
}