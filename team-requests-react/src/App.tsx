import { useEffect, useState } from "react";
import { fetchRequestItems } from "./services/requestsApi";

import type { RequestItem, RequestStatus } from "./types/requestItem";

export function App() {
  const [statusFilter, setStatusFilter] = useState<RequestStatus>("all")
  const [items, setItems] = useState<RequestItem[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState<string>("")

  useEffect(() => {
    async function loadData() {
      try {
        setIsLoading(true)
        setError(null)
        const data = await fetchRequestItems()
        setItems(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setIsLoading(false)
      }
    }
    loadData();
  }, [])

  const filteredItems = items.filter(item => {
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    const matchesSearch = item.requesterName.toLowerCase().includes(searchQuery.trim().toLowerCase());

    return matchesStatus && matchesSearch;
  });

  return (
    <main className="max-w-3xl mx-auto p-6">

      <div className="my-3">
        <input type="text" className="bg-gray-200 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full" value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}></input>
        <p className="space-x-3 text-2xl text-gray-700 font-medium">Selected filter: {statusFilter}</p>
        <div className="flex gap-8 mt-4">
          <button className="font-medium bg-blue-300 rounded-lg px-3 py-1 hover:text-blue-600 cursor-pointer " onClick={() => setStatusFilter("all")}> All</button>
          <button className="font-medium bg-blue-300 rounded-lg px-3 py-1 hover:text-blue-600 cursor-pointer" onClick={() => setStatusFilter("active")}> Active</button>
          <button className="font-medium bg-blue-300 rounded-lg px-3 py-1 hover:text-blue-600 cursor-pointer" onClick={() => setStatusFilter("pending")}> Pending</button>
        </div>
      </div>
      <div>
        {isLoading && <p>Loading...</p>}
        {!isLoading && error && <p>Error: {error} </p>}
        {!isLoading && !error &&
          <ul>
            {filteredItems.map(item =>
              <li className="text-gray-700 font-medium mb-2" key={item.id}>
                <p>{item.requesterName}</p>
              </li>
            )}
          </ul>}
      </div>

    </main>
  );
}

export default App;