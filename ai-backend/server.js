
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

// ================================
// MIDDLEWARE
// ================================

app.use(cors());
app.use(express.json({ limit: "1mb" }));

// ================================
// ENVIRONMENT CONFIGURATION
// ================================

const PORT = process.env.PORT || 5000;

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const GEMINI_MODEL =
  process.env.GEMINI_MODEL || "gemini-2.5-flash";

// ================================
// CONFIGURATION VALIDATION
// ================================

if (!GEMINI_API_KEY) {
  console.error("❌ GEMINI_API_KEY missing in .env");
  process.exit(1);
}

// ================================
// HEALTH CHECK
// ================================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Agri-Mate AI Backend Running 🌱",
    model: GEMINI_MODEL
  });
});

app.get("/health", (req, res) => {
  res.json({
    success: true,
    status: "Online",
    service: "Agri-Mate AI",
    model: GEMINI_MODEL
  });
});

// ================================
// GEMINI AI CHAT API
// POST /api/assistant/chat
// ================================

app.post("/api/assistant/chat", async (req, res) => {

  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, 30000);

  try {

    const { message, language = "hi-IN" } = req.body || {};

    // Validate message

    if (
      !message ||
      typeof message !== "string" ||
      !message.trim()
    ) {
      return res.status(400).json({
        success: false,
        error: "Please provide a valid message."
      });
    }

    console.log("\n🌱 New Farmer Query");
    console.log("Message:", message);
    console.log("Language:", language);
    console.log("Model:", GEMINI_MODEL);

    // Response language

    const responseLanguage =
      language === "hi-IN" ? "Hindi" : "English";

    // AI System Instructions

    const systemInstruction = `
You are Agri-Mate, an intelligent agricultural
assistant designed for Indian farmers.

Your responsibilities:

1. Help farmers with crop selection.
2. Explain soil management.
3. Provide irrigation guidance.
4. Explain sowing and harvesting practices.
5. Help identify common plant diseases.
6. Explain fertilizer and pest management.
7. Provide general farming guidance.

IMPORTANT RULES:

- Respond in simple ${responseLanguage}.
- Use farmer-friendly language.
- Keep answers clear and practical.
- Ask for location, soil type and season
  when required.
- Never assume the farmer's location.
- Never guarantee crop yield or profit.
- Do not invent current weather or market prices.
- Do not provide unsupported pesticide dosages.
- Recommend consulting local agricultural experts
  for serious crop disease problems.

Your goal is to help Indian farmers make
better agricultural decisions.
`;

    // Gemini API URL

    const url =
      "https://generativelanguage.googleapis.com/v1beta/models/" +
      `${encodeURIComponent(GEMINI_MODEL)}:generateContent`;

    console.log("🤖 Sending request to Gemini...");

    // Gemini API request

    const geminiResponse = await fetch(url, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": GEMINI_API_KEY
      },

      signal: controller.signal,

      body: JSON.stringify({

        systemInstruction: {
          parts: [
            {
              text: systemInstruction
            }
          ]
        },

        contents: [
          {
            role: "user",
            parts: [
              {
                text: message.trim()
              }
            ]
          }
        ],

        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 700
        }

      })
    });

    // Read API response

    const data = await geminiResponse.json();

    // Handle Gemini API errors

    if (!geminiResponse.ok) {

      console.error("\n❌ GEMINI API ERROR");
      console.error("HTTP Status:", geminiResponse.status);
      console.error("Error Details:", data.error || data);

      return res.status(502).json({
        success: false,
        error: "Gemini API request failed.",
        status: geminiResponse.status,
        details:
          data.error?.message || "Unknown Gemini API error"
      });
    }

    // Extract AI response

    const reply = data.candidates?.[0]?.content?.parts
      ?.map(part => part.text || "")
      .join("")
      .trim();

    // Check empty response

    if (!reply) {

      console.error("❌ Gemini returned empty response");
      console.error("Gemini response:", data);

      return res.status(502).json({
        success: false,
        error: "AI returned an empty response."
      });
    }

    // Success

    console.log("✅ Gemini response generated successfully");

    return res.status(200).json({
      success: true,
      reply: reply
    });

  } catch (error) {

    console.error("\n❌ ASSISTANT SERVER ERROR");
    console.error(error);

    if (error.name === "AbortError") {
      return res.status(504).json({
        success: false,
        error: "Gemini request timed out. Please try again."
      });
    }

    return res.status(500).json({
      success: false,
      error: "Internal server error.",
      details:
        process.env.NODE_ENV === "development"
          ? error.message
          : undefined
    });

  } finally {

    clearTimeout(timeout);

  }

});

// ================================
// 404 HANDLER
// ================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "API endpoint not found.",
    path: req.originalUrl
  });
});

// ================================
// GLOBAL ERROR HANDLER
// ================================

app.use((err, req, res, next) => {

  console.error("❌ Global Error:", err);

  res.status(500).json({
    success: false,
    error: "Something went wrong on the server."
  });

});

// ================================
// START SERVER
// ================================

app.listen(PORT, "0.0.0.0", () => {

  console.log("\n================================");
  console.log("🌱 AGRI-MATE AI BACKEND");
  console.log("================================");
  console.log(`🚀 Server Port: ${PORT}`);
  console.log(`🤖 Gemini Model: ${GEMINI_MODEL}`);
  console.log(`🌐 URL: http://localhost:${PORT}`);
  console.log("✅ Server Started Successfully");
  console.log("================================\n");

});
