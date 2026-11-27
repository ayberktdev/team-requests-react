export type RequestStatus = "all" | "active" | "pending";

export interface RawApiUser {
    id: number;
    name: string;   
    title: string;
    email: string;
    company?:{
        name?: string;
    }
}

export interface RequestItem {
    id: number;
    requesterName: string;
    email: string;
    department: string;
    status: Exclude<RequestStatus, 'all'>;
}