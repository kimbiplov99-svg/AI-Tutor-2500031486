import torch
from transformers import GPT2Tokenizer, GPT2LMHeadModel

tokenizer = GPT2Tokenizer.from_pretrained("gpt2")

model = GPT2LMHeadModel.from_pretrained("gpt2")

model.eval()

text = input("Enter a Prompt: ") or "What is artificial intelligence?"

inputs = tokenizer(text, return_tensors="pt")

print("\nInput Tokens:")
print(tokenizer.convert_ids_to_tokens(inputs["input_ids"][0]))

with torch.no_grad():
    output_ids = model.generate(
        inputs["input_ids"],
        max_new_tokens=20,
        do_sample=False,
        pad_token_id=tokenizer.eos_token_id
    )

generated_text = tokenizer.decode(
    output_ids[0],
    skip_special_tokens=True
)

print("\nGenerated Text:")
print(generated_text)

print("\nGenerated Token IDs:")
print(output_ids.tolist())

print("\nTotal Generated Sequence Tokens:", output_ids.shape[1])