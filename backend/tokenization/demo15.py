"""Encode a sentence with GPT-2 and display its tokens and attention mask."""

from transformers import AutoTokenizer


def main():
    tokenizer = AutoTokenizer.from_pretrained("gpt2")

    text = input("Enter a sentence: ") or "What is artificial intelligence?"

    # Return PyTorch tensors and include the model's special tokens.
    encoded_input = tokenizer(
        text,
        return_tensors="pt",
        add_special_tokens=True,
    )

    token_ids = encoded_input["input_ids"]
    tokens = tokenizer.convert_ids_to_tokens(token_ids[0])

    # 1 marks a real token; 0 marks padding, which attention should ignore.
    attention_mask = encoded_input["attention_mask"]

    print("Original Sentence:", text)
    print("Number of tokens:", len(tokens))
    print("Tokens:", tokens)
    print("Token IDs:", token_ids[0].tolist())
    print("Attention Mask:", attention_mask[0].tolist())


if __name__ == "__main__":
    main()
