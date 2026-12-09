"""Unit tests for Google AI Studio bridge model selection (post-viva cleanup)."""

from __future__ import annotations

import os
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from scripts.ai_studio_bridge import (
    DEFAULT_MODEL_FALLBACKS,
    resolve_candidate_models,
)

DEPRECATED_MODELS = {"gemini-4-argon", "gemini-3.8-flash", "gemini-2.5-flash"}


class TestAIStudioBridgeModelSelection(unittest.TestCase):
    def test_defaults_exclude_deprecated_models(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            missing_env = Path(tmp) / ".env"
            with mock.patch.dict(os.environ, {}, clear=True):
                models = resolve_candidate_models(env_file=missing_env)
        self.assertEqual(models, list(DEFAULT_MODEL_FALLBACKS))
        self.assertTrue(DEPRECATED_MODELS.isdisjoint(set(models)))

    def test_preferred_model_takes_exclusive_priority(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            env_file = Path(tmp) / ".env"
            env_file.write_text("AI_STUDIO_MODEL=gemini-4-hydrogen\n", encoding="utf-8")
            with mock.patch.dict(os.environ, {"AI_STUDIO_MODEL": "gemini-3.5-flash-lite"}, clear=True):
                models = resolve_candidate_models(
                    preferred_model="gemini-4-carbon",
                    env_file=env_file,
                )
        self.assertEqual(models, ["gemini-4-carbon"])

    def test_process_env_and_dotenv_overrides_are_deduplicated(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            env_file = Path(tmp) / ".env"
            env_file.write_text('AI_STUDIO_MODEL="gemini-4-hydrogen"\n', encoding="utf-8")
            with mock.patch.dict(os.environ, {"AI_STUDIO_MODEL": "gemini-4-carbon"}, clear=True):
                models = resolve_candidate_models(env_file=env_file)
        self.assertEqual(
            models,
            ["gemini-4-carbon", "gemini-4-hydrogen", "gemini-3.5-flash-lite"],
        )

    def test_dotenv_override_prepended_when_env_unset(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            env_file = Path(tmp) / ".env"
            env_file.write_text("AI_STUDIO_MODEL=custom-preview-model\n", encoding="utf-8")
            with mock.patch.dict(os.environ, {}, clear=True):
                models = resolve_candidate_models(env_file=env_file)
        self.assertEqual(models[0], "custom-preview-model")
        self.assertEqual(models[1:], list(DEFAULT_MODEL_FALLBACKS))


if __name__ == "__main__":
    unittest.main()
