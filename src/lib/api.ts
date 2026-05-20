export async function chat(message: string, history: any[] = []) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, history }),
  });
  if (!response.ok) throw new Error("Failed to chat");
  return response.json();
}

export async function research(topic: string, depth: "standard" | "deep" = "standard") {
  const response = await fetch("/api/research", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ topic, depth }),
  });
  if (!response.ok) throw new Error("Failed to research");
  return response.json();
}

export async function processData(rawData: any, operation: string) {
  const response = await fetch("/api/process-data", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ rawData, operation }),
  });
  if (!response.ok) throw new Error("Failed to process data");
  return response.json();
}
