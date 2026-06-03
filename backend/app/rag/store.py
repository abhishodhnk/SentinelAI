from __future__ import annotations

from functools import lru_cache
from typing import Any
from uuid import uuid4

import chromadb

from app.core.config import settings
from app.rag.embeddings import HashEmbeddingFunction


@lru_cache(maxsize=1)
def get_collection():
    client = chromadb.PersistentClient(path=settings.chroma_path)
    return client.get_or_create_collection(
        name=settings.chroma_collection,
        embedding_function=HashEmbeddingFunction(),
    )


def ingest_documents(documents: list[str], metadatas: list[dict[str, Any]] | None = None, ids: list[str] | None = None) -> list[str]:
    collection = get_collection()

    if ids is None:
        ids = [str(uuid4()) for _ in documents]

    collection.add(
        documents=documents,
        metadatas=metadatas,
        ids=ids,
    )

    return ids


def query_documents(query: str, top_k: int = 5) -> dict[str, Any]:
    collection = get_collection()

    result = collection.query(
        query_texts=[query],
        n_results=top_k,
        include=["documents", "metadatas", "distances"],
    )

    # Chroma returns lists per query. We only support one query per request.
    out = {
        "ids": (result.get("ids") or [[]])[0],
        "documents": (result.get("documents") or [[]])[0],
        "metadatas": (result.get("metadatas") or [[]])[0],
        "distances": (result.get("distances") or [[]])[0],
    }
    return out
