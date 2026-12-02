import { memo } from "react";
import type { RequestItem } from "../types/requestItem";
interface RequestCardProps {
    item: RequestItem,
    onToggleStatus: (id: number) => void;
}
export const RequestCard = memo(function RequestCard({ item, onToggleStatus }: RequestCardProps) {
    console.log("Cart is rendered:", item.id);
    return (
        <li className="bg-blue-50 p-3 mb-1 flex items-center justify-between" >
            <div>
                <h3 className="font-medium">{item.requesterName}</h3>
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${item.status === "active" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>{item.status}</span>
            </div>
            <button onClick={() => onToggleStatus(item.id)} className="cursor-pointer font-bold text-sm bg-red-700 rounded text-red-200 p-1"> Change status </button>

        </li >
    )
})
