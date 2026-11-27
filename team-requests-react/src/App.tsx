import { useEffect, useState } from "react";
import { fetchRequestItems } from "./services/requestsApi";
import type { RequestItem } from "./types/requestItem";

export function App() {
  const [items, setItems] = useState<RequestItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      setIsLoading(true);
      setError(null);

      try {
        const data = await fetchRequestItems(controller.signal);
        setItems(data);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        setError(err instanceof Error ? err.message : "Beklenmeyen bir hata oluştu");
      } finally {
        setIsLoading(false);
      }
    }

    loadData();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <main>
      <h1>Ekip &amp; Talep Takip Paneli</h1>

      {isLoading && <p>Kayıtlar yükleniyor...</p>}

      {!isLoading && error && <p role="alert">Hata: {error}</p>}

      {!isLoading && !error && items.length === 0 && (
        <p>Gösterilecek kayıt bulunamadı.</p>
      )}

      {!isLoading && !error && items.length > 0 && (
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <strong>{item.requesterName}</strong> — {item.department} ({item.status})
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default App;