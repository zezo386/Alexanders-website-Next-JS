"use client";

export default function UsersList({ users }: {users: any}){

    return (
        <div className="y-overflow-auto">
            <table className="max-h-200 w-full">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Role</th>
                        <th>Department</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {users.map((user: any)=>(
                        <tr key={user.id}>
                            <td>{user.name}</td>
                            <td>{user.role}</td>
                            <td>{user.department}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
};