import { pipeline } from "@xenova/transformers";

// Load your model folder (LoRA merged model)
let generator: any = null;

export const loadModel = async () => {
  if (!generator) {
    console.log("🔄 Loading local LoRA model...");
    generator = await pipeline("text-generation", "./models/my-lora-model");
    console.log("✅ Model loaded successfully!");
  }
  return generator;
};
