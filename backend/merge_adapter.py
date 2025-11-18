import os
import torch
from transformers import AutoModelForCausalLM, AutoTokenizer
from peft import PeftModel, PeftConfig

# -----------------------------
# CONFIGURATION
# -----------------------------
BASE_MODEL = "openai-gpt"
# ADAPTER_PATH = "/Users/abdulkodir/Documents/UKK1/backend/career"  # ✅ full local path
MERGED_OUTPUT = "/Users/abdulkodir/Documents/UKK1/backend/merged_model"
ADAPTER_PATH = "akiraaqira/career"


# -----------------------------
# START
# -----------------------------
print("🔧 Loading PEFT config locally...")
peft_config = PeftConfig.from_pretrained(ADAPTER_PATH)

print(f"🔧 Loading base model: {peft_config.base_model_name_or_path or BASE_MODEL}")
base_model = AutoModelForCausalLM.from_pretrained(
    peft_config.base_model_name_or_path or BASE_MODEL,
    torch_dtype=torch.float16
)

print("🔧 Loading tokenizer...")
tokenizer = AutoTokenizer.from_pretrained(peft_config.base_model_name_or_path or BASE_MODEL)

print(f"🔍 Applying LoRA adapter from local path: {ADAPTER_PATH}")
model = PeftModel.from_pretrained(
    base_model,
    ADAPTER_PATH,
    local_files_only=True
)

print("🔄 Merging LoRA weights into base model...")
merged_model = model.merge_and_unload()

print(f"💾 Saving merged model to: {MERGED_OUTPUT}")
os.makedirs(MERGED_OUTPUT, exist_ok=True)
merged_model.save_pretrained(MERGED_OUTPUT)
tokenizer.save_pretrained(MERGED_OUTPUT)

print("✅ Merge complete! You can now load from ./merged_model")
