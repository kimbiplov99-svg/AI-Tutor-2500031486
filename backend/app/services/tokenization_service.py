
from transformers import (
    GPT2Tokenizer,
    BertTokenizer,
    XLMRobertaTokenizer
)


# =====================================================
# 1. LOAD PRETRAINED TOKENIZERS ONCE
# =====================================================

bpe_tokenizer = None
wordpiece_tokenizer = None
unigram_tokenizer = None


def _get_tokenizer(algorithm: str):
    global bpe_tokenizer, wordpiece_tokenizer, unigram_tokenizer

    if algorithm == "bpe" and bpe_tokenizer is None:
        bpe_tokenizer = GPT2Tokenizer.from_pretrained("gpt2")
    elif algorithm == "wordpiece" and wordpiece_tokenizer is None:
        wordpiece_tokenizer = BertTokenizer.from_pretrained("bert-base-uncased")
    elif algorithm == "unigram" and unigram_tokenizer is None:
        unigram_tokenizer = XLMRobertaTokenizer.from_pretrained("xlm-roberta-base")

    return {"bpe": bpe_tokenizer, "wordpiece": wordpiece_tokenizer,
            "unigram": unigram_tokenizer}.get(algorithm)


# =====================================================
# 2. TOKENIZATION SERVICE
# =====================================================

def tokenize_text(text: str, algorithm: str):

    if not text.strip():
        raise ValueError("Input text cannot be empty")

    if algorithm == "word":

        tokens = text.split()

    elif algorithm == "character":

        tokens = list(text)

    elif algorithm in {"bpe", "wordpiece", "unigram"}:

        tokens = _get_tokenizer(algorithm).tokenize(text)

    else:

        raise ValueError(
            "Unsupported tokenization algorithm"
        )

    return {
        "success": True,
        "original_text": text,
        "algorithm": algorithm,
        "tokens": tokens,
        "token_count": len(tokens)
    }
