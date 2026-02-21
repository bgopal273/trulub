import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.post("/generate", async (req, res) => {
  const { prompt } = req.body;

  try {
    console.log("Received prompt:", prompt);
    console.log("API Key exists:", !!process.env.GROQ_API_KEY);

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-120b",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: 1024
      })
    });

    console.log("Response status:", response.status);
    const text = await response.text();
    console.log("Response text:", text);

    if (!response.ok) {
      console.error("API Error Response:", text);
      try {
        const errorData = JSON.parse(text);
        return res.status(response.status).json({ error: errorData.error?.message || "API Error 💔" });
      } catch {
        return res.status(response.status).json({ error: `API Error: ${response.status}` });
      }
    }

    try {
      const data = JSON.parse(text);
      const result = data.choices[0].message.content;
      res.json({ result: result });
    } catch (parseError) {
      console.error("JSON Parse Error:", parseError, "Text was:", text);
      res.status(500).json({ error: "Invalid response from API 💔" });
    }

  } catch (error) {
    console.error("Server Error:", error);
    res.status(500).json({ error: error.message || "Something went wrong 💔" });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000 💖");
});
