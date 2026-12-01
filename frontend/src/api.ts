import type { Lagu, LaguInput, Mood } from "./types";

const BASE = import.meta.env.VITE_API_URL ?? "http://localhost:3000/api";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(BASE + path, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw new Error("Tidak dapat terhubung ke server. Pastikan backend sedang berjalan.");
  }

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(data?.error ?? `Terjadi kesalahan (${res.status})`);
  }
  return data as T;
}

export const getMood = () => request<Mood[]>("/mood");

export const getLagu = () => request<Lagu[]>("/lagu");

export const tambahLagu = (data: LaguInput) =>
  request<Lagu>("/lagu", { method: "POST", body: JSON.stringify(data) });

export const ubahLagu = (id: number, data: LaguInput) =>
  request<Lagu>(`/lagu/${id}`, { method: "PUT", body: JSON.stringify(data) });

export const hapusLagu = (id: number) =>
  request<{ pesan: string }>(`/lagu/${id}`, { method: "DELETE" });