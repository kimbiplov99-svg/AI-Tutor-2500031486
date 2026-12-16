import torch
from transformers import GPT2Tokenizer, GPT2Model

tokenizer = GPT2Tokenizer.from_pretrained("gpt2")

model = GPT2Model.from_pretrained("gpt2")

model.eval()

text = input("Enter a sentence: ") or "What is artificial intelligence?"

inputs = tokenizer(text, return_tensors="pt")
input_ids = inputs["input_ids"]

tokens = tokenizer.convert_ids_to_tokens(input_ids[0])

seq_len = input_ids.shape[1]

if seq_len > model.config.n_positions:
    raise ValueError("Input exceeds GPT-2 maximum context length.")

position_ids = torch.arange(seq_len).unsqueeze(0)

with torch.no_grad():

    token_embeddings = model.wte(input_ids)

    position_embeddings = model.wpe(position_ids)

    embeddings = token_embeddings + position_embeddings

    block = model.h[0]

    hidden_states = block.ln_1(embeddings)

    qkv = block.attn.c_attn(hidden_states)

    num_heads = model.config.n_head

    head_dim = model.config.n_embd // num_heads

    qkv = qkv.view(1, seq_len, num_heads, 3 * head_dim)

    query, key, value = qkv.split(head_dim, dim=-1)

    query = query.permute(0, 2, 1, 3)
    key = key.permute(0, 2, 1, 3)
    value = value.permute(0, 2, 1, 3)

print("\nInput Sentence:", text)
print("\nTokens:", tokens)
print("Token IDs:", input_ids.tolist())

print("\nHidden Dimension:", model.config.n_embd)
print("Number of Attention Heads:", num_heads)
print("Dimension of Each Head:", head_dim)

print("\nQuery Shape:", query.shape)
print("Key Shape:", key.shape)
print("Value Shape:", value.shape)

print("\nQuery Matrix (First Head, First 5 x 4):")
print(query[0, 0, :5, :4])

print("\nKey Matrix (First Head, First 5 x 4):")
print(key[0, 0, :5, :4])

print("\nValue Matrix (First Head, First 5 x 4):")
print(value[0, 0, :5, :4])