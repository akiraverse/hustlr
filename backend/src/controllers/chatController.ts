import { Request, Response } from "express";
import { loadModel } from "../middleware/modelLoader";

export const handleChat = async (req: Request, res: Response) => {
	try {
		const { message } = req.body;
		const model = await loadModel();

		// Generate response
		const result = await model(message, {
			max_new_tokens: 200,
			temperature: 0.7,
			top_p: 0.9,
		});

		const text = result[0]?.generated_text || "No response generated.";
		res.json({ response: text });
	} catch (error) {
		console.error("❌ Chat error:", error);
		res.status(500).json({ error: "Failed to generate response" });
	}
};
