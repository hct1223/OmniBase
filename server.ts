import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// AI Chat Endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history = [], systemInstruction } = req.body;
    
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: systemInstruction || "You are OmniBase AI, a professional industry-universal AI base platform assistant.",
      },
      history: history.map((h: any) => ({
        role: h.role,
        parts: [{ text: h.content }],
      })),
    });

    const result = await chat.sendMessage({ message });
    res.json({ content: result.text });
  } catch (error: any) {
    console.error("Chat Error:", error);
    res.status(500).json({ error: error.message });
  }
});

// Deep Research Endpoint
app.post("/api/research", async (req, res) => {
  try {
    const { topic, depth = "standard" } = req.body;
    
    const prompt = `
      Perform a deep research analysis on the following topic: "${topic}".
      Depth Level: ${depth}

      Please provide a structured report in Markdown format including:
      1. Executive Summary
      2. Multi-dimensional Analysis (Policy, Market, Technology, Risk)
      3. Logic Deduction & Trends
      4. Pros & Cons Comparison
      5. Core Evidence & Data Points
      6. Conclusion and Strategic Recommendations

      Ensure the tone is professional, rigorous, and data-driven.
    `;

    const result = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: depth === "deep" ? ThinkingLevel.HIGH : ThinkingLevel.LOW },
      }
    });

    res.json({ report: result.text });
  } catch (error: any) {
    console.error("Research Error:", error);
    res.status(500).json({ error: error.message });
  }
});

// Data Synthesis / Governance Endpoint
app.post("/api/process-data", async (req, res) => {
  try {
    const { rawData, operation } = req.body;
    
    const prompt = `
      Perform the following operation: "${operation}" on the provided data.
      Raw Data: ${JSON.stringify(rawData)}

      Return a JSON object with:
      1. processedData: The result of the operation
      2. summary: A brief explanation of what was done
      3. flags: Any anomalies or risks found
    `;

    const result = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    res.json(JSON.parse(result.text || "{}"));
  } catch (error: any) {
    console.error("Data Process Error:", error);
    res.status(500).json({ error: error.message });
  }
});

// Vite middleware for development
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

setupVite();
