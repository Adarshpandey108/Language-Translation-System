from transformers import MBartForConditionalGeneration, MBart50TokenizerFast
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# Initialize model and tokenizer
model_name = "facebook/mbart-large-50-many-to-many-mmt"
tokenizer = MBart50TokenizerFast.from_pretrained(model_name)
model = MBartForConditionalGeneration.from_pretrained(model_name)

app = FastAPI()

# Add CORS middleware to allow cross-origin requests from frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for development; restrict in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Define request body schema
class TranslationRequest(BaseModel):
    text: str
    target_lang: str  # language code like 'hi_IN', 'ta_IN', etc.

# Define /translate endpoint
@app.post("/translate")
def translate(req: TranslationRequest):
    # Set source language explicitly before tokenizing
    tokenizer.src_lang = "en_XX"
    inputs = tokenizer(req.text, return_tensors="pt")
    translated_tokens = model.generate(
        **inputs, forced_bos_token_id=tokenizer.lang_code_to_id[req.target_lang]
    )
    translation = tokenizer.batch_decode(translated_tokens, skip_special_tokens=True)[0]
    return {"translation": translation}
