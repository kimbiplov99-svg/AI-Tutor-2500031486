import torch
from transformers import T5Tokenizer, T5ForConditionalGeneration, T5Config

tokenizer = T5Tokenizer.from_pretrained("t5-small")

config = T5Config.from_pretrained("t5-small")

config._attn_implementation = "eager"

model = T5ForConditionalGeneration.from_pretrained(
    "t5-small",
    config=config
)

model.eval()

text = input("Enter a sentence: ") or "What is artificial intelligence?"

inputs = tokenizer(text, return_tensors="pt")

decoder_input_ids = model._shift_right(inputs["input_ids"])

tokens = tokenizer.convert_ids_to_tokens(inputs["input_ids"][0])

print("\nTokens:", tokens)
print("Token IDs:", inputs["input_ids"].tolist())

with torch.no_grad():
    outputs = model(
        input_ids=inputs["input_ids"],
        attention_mask=inputs["attention_mask"],
        decoder_input_ids=decoder_input_ids,
        output_attentions=True,
        return_dict=True
    )

encoder_attention = outputs.encoder_attentions[0]

decoder_attention = outputs.decoder_attentions[0]

cross_attention = outputs.cross_attentions[0]

print("\nT5 Encoder Self-Attention:")
print(encoder_attention[0, 0])

print("\nT5 Decoder Causal Self-Attention:")
print(decoder_attention[0, 0])

print("\nT5 Cross-Attention:")
print(cross_attention[0, 0])

print("\nEncoder Attention Shape:", encoder_attention.shape)
print("Decoder Attention Shape:", decoder_attention.shape)
print("Cross Attention Shape:", cross_attention.shape)