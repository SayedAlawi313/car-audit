# Candidate: Blocking I/O Inside Python asyncio Event Loop Starves Coroutines

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Calling synchronous blocking libraries (such as `requests.get()` or `time.sleep()`) directly inside an `async def` coroutine freezes the entire `asyncio` event loop for all concurrent requests. Use async clients or offload blocking calls via `await asyncio.to_thread(...)`.
Source Context: FastAPI or aiohttp asynchronous backend service
Evidence: A single slow synchronous HTTP call inside an `async def` handler stalls health checks and unrelated concurrent requests.
