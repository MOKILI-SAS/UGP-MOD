const API_URL = import.meta.env.VITE_API_URL ?? "/api/v1";

async function getJson<T>(path: string, fallback: T): Promise<T> {
  try {
    const response = await fetch(`${API_URL}${path}`);
    if (!response.ok) return fallback;
    return (await response.json()) as T;
  } catch {
    return fallback;
  }
}

export async function postContact(payload: {
  name: string;
  email: string;
  topic: string;
  message: string;
  website: string;
}): Promise<boolean> {
  try {
    const response = await fetch(`${API_URL}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return response.ok;
  } catch {
    return false;
  }
}

export { getJson };
