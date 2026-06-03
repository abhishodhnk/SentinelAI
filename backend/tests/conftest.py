import os

import shutil
import tempfile
from pathlib import Path
from uuid import uuid4

import pytest

# IMPORTANT: this must run before importing `app.*` modules.
# Use a file-based SQLite DB so multiple TestClients share state during tests.
os.environ.setdefault("SENTINELAI_DATABASE_URL", "sqlite:///./test_sentinelai.db")

# Isolate Chroma persistence for tests.
_TEST_CHROMA_PATH = Path(tempfile.gettempdir()) / f"sentinelai_chroma_{uuid4().hex}"
os.environ.setdefault("SENTINELAI_CHROMA_PATH", str(_TEST_CHROMA_PATH))
os.environ.setdefault("SENTINELAI_CHROMA_COLLECTION", "test_kb")


@pytest.fixture(autouse=True, scope="session")
def _cleanup_test_artifacts() -> None:
	yield
	shutil.rmtree(_TEST_CHROMA_PATH, ignore_errors=True)
