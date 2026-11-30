import { useState, type SubmitEvent } from "react";
import type { RequestItem } from "../types/requestItem";
interface AddRequestFormProps {
    onAddRequest: (newItem: RequestItem) => void;
}

export function AddRequestForm({ onAddRequest }: AddRequestFormProps) {
    const [requesterName, setRequesterName] = useState<string>("")
    const [department, setDepartment] = useState<string>("")
    const [email, setEmail] = useState<string>("")

    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!requesterName.trim()) return;
        const newItem: RequestItem = {
            id: Date.now(),
            requesterName: requesterName.trim(),
            department: department.trim() || "Genel Operasyon",
            email: email.trim(),
            status: "pending",
        }

        onAddRequest(newItem);
        setRequesterName("")
        setDepartment("")
        setEmail("")
    }
    return (
        <form className="p-3 mb-4 border border-black rounded-lg flex flex-col " onSubmit={handleSubmit}>
            <input className="bg-white text-black border-1 border-gray-100 rounded p-1 my-1" onChange={(e) => setRequesterName(e.target.value)} placeholder="Requester name" value={requesterName} />
            <input className="bg-white text-black border-1 border-gray-100 rounded p-1 my-1" onChange={(e) => setDepartment(e.target.value)} placeholder="Department" value={department} />
            <input className="bg-white text-black border-1 border-gray-100 rounded p-1 my-1" onChange={(e) => setEmail(e.target.value)} placeholder="Email" value={email} />
            <div className="flex justify-center ">

                <button className="bg-blue-500 w-fit px-3 text-white font-bold text-lg rounded mt-3" type="submit">Add new person</button>
            </div>
        </form>
    );
}
