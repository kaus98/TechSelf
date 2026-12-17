"""OpenAI-compatible chat client, modelled on NewsScrapper's utils/ai/api_client.py.

Configure with environment variables (never store keys in files):
    LLM_ENDPOINT    default http://localhost:8000   (e.g. the local llama server)
    LLM_API_PATH    default v1
    LLM_MODEL       default Gemma-4-E4B
    LLM_API_KEY     optional, only needed for hosted providers
    LLM_VERIFY_SSL  default true
"""
import os
import re

import requests

ENDPOINT = os.environ.get("LLM_ENDPOINT", "http://localhost:8000").rstrip("/")
API_PATH = os.environ.get("LLM_API_PATH", "v1").strip("/")
MODEL = os.environ.get("LLM_MODEL", "Gemma-4-E4B")
API_KEY = os.environ.get("LLM_API_KEY", "")
VERIFY_SSL = os.environ.get("LLM_VERIFY_SSL", "true").lower() not in ("0", "false", "no")


class LLMError(RuntimeError):
    pass


def chat(messages, max_tokens=800, temperature=0.3, timeout=300):
    url = f"{ENDPOINT}/{API_PATH}/chat/completions" if API_PATH else f"{ENDPOINT}/chat/completions"
    headers = {"Content-Type": "application/json"}
    if API_KEY:
        headers["Authorization"] = f"Bearer {API_KEY}"
    payload = {"model": MODEL, "messages": messages, "max_tokens": max_tokens, "temperature": temperature,
               "chat_template_kwargs": {"enable_thinking": False}}
    try:
        response = requests.post(url, headers=headers, json=payload, timeout=timeout, verify=VERIFY_SSL)
    except requests.RequestException as e:
        raise LLMError(f"Cannot reach LLM at {url}: {e}") from e
    if response.status_code != 200:
        raise LLMError(f"LLM returned HTTP {response.status_code}: {response.text[:300]}")
    message = response.json()["choices"][0]["message"]
    text = (message.get("content") or "").strip()
    text = re.sub(r"<thinking>.*?</thinking>", "", text, flags=re.IGNORECASE | re.DOTALL).strip()
    if not text:
        text = (message.get("reasoning_content") or "").strip()
    if not text:
        raise LLMError("LLM returned an empty response")
    return text
