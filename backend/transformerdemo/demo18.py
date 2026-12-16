import torch
from transformers import GPT2Tokenizer, GPT2Model

tokenizer = GPT2Tokenizer.from_pretrained("gpt2")

model = GPT2Model.from_pretrained("gpt2")

model.eval()

text = input("Enter a sentence: ") or "What is artificial intelligence?"

inputs = tokenizer(text, return_tensors="pt",add_special_tokens=True)

input_ids = inputs["input_ids"]

tokens = tokenizer.convert_ids_to_tokens(input_ids[0])

print("\nOriginal Sentence:", text)
print("Number of Tokens:", len(tokens))
print("\nTokens:", tokens)
print("Token IDs:", input_ids.tolist())

with torch.no_grad():
    token_embeddings = model.wte(input_ids)

    position_ids = torch.arange(input_ids.shape[1]).unsqueeze(0)
    position_embeddings = model.wpe(position_ids)

    embeddings = token_embeddings + position_embeddings

print("\nToken Embeddings (first 5 x 4):")
print(token_embeddings[0, :5, :4])

print("\nPositional Embeddings (first 5 x 4):")
print(position_embeddings[0, :5, :4])

print("\nCombined Embeddings (first 5 x 4):")
print(embeddings[0, :5, :4])