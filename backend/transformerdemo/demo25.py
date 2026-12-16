import torch
from transformers import GPT2Tokenizer, GPT2LMHeadModel

tokenizer = GPT2Tokenizer.from_pretrained("gpt2")

model = GPT2LMHeadModel.from_pretrained("gpt2")

model.eval()

text = input("Enter a sentence: ") or "What is artificial intelligence?"

inputs = tokenizer(text, return_tensors="pt")
input_ids = inputs["input_ids"]

tokens = tokenizer.convert_ids_to_tokens(input_ids[0])

print("\nTokens:", tokens)
print("Token IDs:", input_ids.tolist())

with torch.no_grad():
    outputs = model(**inputs)

logits = outputs.logits

next_token_logits = logits[0, -1, :]

print("\nFirst 10 Logit Values:")
print(next_token_logits[:10])

print("\nComplete Logits Shape:", logits.shape)
print("Final Position Logits Shape:", next_token_logits.shape)