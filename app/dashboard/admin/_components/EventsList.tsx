"use client";

import { deleteEvent } from "../action";

export default function EventsList({ events }: {events: any}){

    return (
        <div className="overflow-y-auto">
            <table className="max-h-200 w-full">
                <thead>
                    <tr>
                        <th>Event name</th>
                        <th>Event Date</th>
                        <th>Delete Event</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-grey-200">
                    {events.map((event: any)=>(
                        <tr key={event.id}>
                            <td>{event?.name}</td>
                            <td>{event?.date.toISOString().split("T")[0]}</td>
                            <td><button onClick={(e)=>deleteEvent(event?.id)}>Delete Event</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
            
        </div>
    )
}