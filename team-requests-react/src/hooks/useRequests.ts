import { useCallback, useEffect, useState } from "react";
import { fetchRequestItems } from "../services/requestsApi";
import type { RequestItem } from "../types/requestItem";

export function useRequests() {
    const [items, setItems] = useState<RequestItem[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)
    useEffect(() => {
        const controller = new AbortController();
        async function loadData() {
            try {
                setIsLoading(true)
                setError(null)
                const data = await fetchRequestItems(controller.signal)
                setItems(data)
            } catch (err) {
                if (err instanceof DOMException && err.name === "AbortError") return;
                setError(err instanceof Error ? err.message : "Unexpected error occured.")
            } finally {
                setIsLoading(false)
            }
        }
        loadData();
        return () => { controller.abort(); };
    }, [])
    const toggleStatus = useCallback((id: number) => {
        setItems(prevItems => prevItems.map(item =>
            item.id === id ? { ...item, status: item.status === 'active' ? 'pending' : 'active' } : item
        ))
    }, []);
    const addRequest = useCallback((newItem: RequestItem) => {
        setItems(prevItems => [...prevItems, newItem])
        // if we want to add it on top we would use 
        // setItems(prevItems => [...prevItems, newItem])    
    }, []);
    return { items, isLoading, error, toggleStatus, addRequest };
}