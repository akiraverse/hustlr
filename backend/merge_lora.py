from peft import PeftModel
from transformers import AutoModelForCausalLM, AutoTokenizer

BASE_MODEL = "openai-gpt"  # or your original base model
ADAPTER_PATH = "./career"  # folder containing LoRA adapter
OUTPUT_PATH = "./career_merged"

print("Loading base model...")
model = AutoModelForCausalLM.from_pretrained(BASE_MODEL)
tokenizer = AutoTokenizer.from_pretrained(BASE_MODEL)

print("Applying LoRA adapter...")
model = PeftModel.from_pretrained(model, ADAPTER_PATH)

print("Merging and saving...")
model = model.merge_and_unload()
model.save_pretrained(OUTPUT_PATH)
tokenizer.save_pretrained(OUTPUT_PATH)

print("✅ Merged model saved to", OUTPUT_PATH)
