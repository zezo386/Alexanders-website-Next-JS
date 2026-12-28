"use client";

import { approveUser, RejectUser, changeReviewDate } from "../action";
import { useState } from "react";

export default function PendingUsersList({ pendingUsers }: { pendingUsers: any}){

    const [dates, setDates] = useState<Record<string, string>>({});

    const handleDateChange = (id: string, value: string)=>{
        setDates(prev => ({...prev, [id]: value}));
    }

    return (
        <div className="overflow-y-auto">
            <table className="max-h-200 w-full">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Current review Date</th>
                        <th>actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-grey-200">
                {pendingUsers.map((user: any) => {
                    const original = user.reviewDate
                        ? new Date(user.reviewDate).toISOString().split("T")[0]
                        : "";
                    const current = dates[user.id] ?? original;

                    return (
                        <tr key={user.id}>
                        <td>{user?.name}</td>
                        <td>{original || "No current review date"}</td>
                        <td>
                            <input
                            type="date"
                            value={current}
                            onChange={(e) => handleDateChange(user.id, e.target.value)}
                            />
                            <button
                            type="button"
                            disabled={!current}
                            onClick={() => changeReviewDate(user.id, current)}
                            >
                            Change Review date
                            </button>
                        </td>
                        <td>
                            <div className="flex gap-4">
                            <button type="button" onClick={() => approveUser(user.id)}>Approve</button>
                            <button type="button" onClick={() => RejectUser(user.id)}>Reject</button>
                            </div>
                        </td>
                        </tr>
                    );
                    })}
                </tbody>
            </table>
        </div>
    )
}