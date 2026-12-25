"""Inspect the AI Tutor ChromaDB collections and a few stored chunks."""

from pathlib import Path

import chromadb
from chromadb.config import Settings


DB_PATH = Path(__file__).resolve().parent / "chroma_db"


def main() -> None:
    client = chromadb.PersistentClient(
        path=str(DB_PATH),
        settings=Settings(anonymized_telemetry=False),
    )
    collections = client.list_collections()

    print(f"ChromaDB path: {DB_PATH}")
    if not collections:
        print("No collections found.")
        return

    for item in collections:
        name = item if isinstance(item, str) else item.name
        collection = client.get_collection(name=name)
        result = collection.get(limit=5, include=["documents", "metadatas"])
        print(f"\nCollection: {name} ({collection.count()} chunks)")
        for chunk_id, document, metadata in zip(
            result["ids"], result["documents"] or [], result["metadatas"] or []
        ):
            excerpt = (document or "").replace("\n", " ")[:250]
            print(f"- {chunk_id}: {metadata} | {excerpt}")


if __name__ == "__main__":
    main()
