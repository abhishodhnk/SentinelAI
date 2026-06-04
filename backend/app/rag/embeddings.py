from __future__ import annotations

import hashlib
import math
import re
from typing import Iterable


class HashEmbeddingFunction:
    """Deterministic local embedding function.

    This is a lightweight stand-in for real embedding models (OpenAI, Gemini,
    sentence-transformers, etc.) so the RAG scaffold runs without API keys.
    """

    def __init__(self, dim: int = 384) -> None:
        self.dim = dim

    # chromadb embedding-function interface helpers
    def name(self) -> str:
        return "sentinelai-hash-embedding-v1"

    def get_config(self) -> dict:
        return {"dim": self.dim}

    def is_legacy(self) -> bool:
        return False

    def _embed_one(self, text: str) -> list[float]:
        vec = [0.0] * self.dim
        tokens = re.findall(r"[a-zA-Z0-9_]+", (text or "").lower())

        for token in tokens:
            digest = hashlib.blake2b(token.encode("utf-8"), digest_size=8).digest()
            h = int.from_bytes(digest, "big", signed=False)
            idx = h % self.dim
            sign = 1.0 if (h & 1) == 0 else -1.0
            vec[idx] += sign

        norm = math.sqrt(sum(x * x for x in vec))
        if norm > 0:
            vec = [x / norm for x in vec]
        return vec

    def __call__(self, input: Iterable[str]) -> list[list[float]]:  # chromadb embedding hook
        return [self._embed_one(text) for text in input]

    def embed_documents(self, input: list[str]) -> list[list[float]]:
        return [self._embed_one(text) for text in input]

    def embed_query(self, input: list[str]) -> list[list[float]]:
        return [self._embed_one(text) for text in input]
