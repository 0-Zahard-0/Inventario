import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const originalSetItem = window.localStorage.setItem.bind(window.localStorage);
window.localStorage.setItem = ((key: string, value: string) => {
  originalSetItem(key, value);
  if (key === "products:changed") {
    window.dispatchEvent(new Event("products:changed"));
  }
}) as Storage["setItem"];

const originalFetch = window.fetch.bind(window);
window.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
  const res = await originalFetch(input, init);

  const method = (init?.method ?? "GET").toUpperCase();
  const url =
    typeof input === "string" ? input : (input instanceof URL ? input.toString() : input.url);

  const isProductsEndpoint = /\/products(\/|$)/.test(url);
  const isMutating = ["POST", "PUT", "PATCH", "DELETE"].includes(method);

  if (isProductsEndpoint && isMutating && res.ok) {
    window.localStorage.setItem("products:changed", String(Date.now()));
    window.dispatchEvent(new Event("products:changed"));
  }

  return res;
}) as typeof window.fetch;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
