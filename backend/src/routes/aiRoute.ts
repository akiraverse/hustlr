// import express from "express";
// import fetch from "node-fetch";

// const router = express.Router();

// // Define the expected structure of the Hugging Face API response
// interface HFChatResponse {
//   choices?: {
//     message?: {
//       role?: string;
//       content?: string;
//     };
//   }[];
//   error?: string;
// }

// router.post("/ask", async (req, res) => {
//   try {
//     const { prompt } = req.body;
//     if (!prompt)
//       return res.status(400).json({ error: "Missing 'prompt' in request body" });

//     const response = await fetch(
//       "https://router.huggingface.co/v1/chat/completions",
//       {
//         method: "POST",
//         headers: {
//           Authorization: `Bearer ${process.env.HUGGINGFACE_HUB_TOKEN}`,
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           model: "akiraaqira/bismillahbisa", // your Hugging Face model
//           messages: [
//             {
//               role: "user",
//               content: prompt,
//             },
//           ],
//           max_tokens: 150,
//           temperature: 0.7,
//         }),
//       }
//     );

//     if (!response.ok) {
//       const text = await response.text();
//       console.error("❌ HF API error:", response.status, text);
//       return res.status(response.status).json({
//         error: `HF API error: ${response.status} ${text}`,
//       });
//     }

//     // ✅ Safely cast the JSON result
//     const data = (await response.json()) as HFChatResponse;

//     // ✅ Extract the generated message
//     const message =
//       data?.choices?.[0]?.message?.content || "No response generated.";

//     res.json({ result: message });
//   } catch (err: any) {
//     console.error("⚠️ Server error:", err.message);
//     res.status(500).json({ error: err.message });
//   }
// });

// export default router;
