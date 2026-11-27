import type { RawApiUser, RequestItem } from "../types/requestItem";
const API_URL ='https://jsonplaceholder.typicode.com/users';

export async function fetchRequestItems(signal?: AbortSignal): Promise<RequestItem[]> {
  const response = await fetch(API_URL, { signal });

  if (!response.ok) {
    throw new Error(`Veri alınamadı (HTTP ${response.status})`);
  }

  const rawUsers: RawApiUser[] = await response.json();

  return rawUsers.map((user, index) => ({
    id: user.id,
    requesterName: user.name,
    email: user.email,
    department: user.company?.name ?? "Genel Operasyon",
    status: index % 2 === 0 ? "active" : "pending",
  }));
}
