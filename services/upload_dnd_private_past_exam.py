import json
import os
import sys
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import quote
from urllib.request import Request, urlopen


BUCKET = "dnd-private-exams"


def request_json(url: str, key: str, method: str = "GET", body: bytes | None = None):
    request = Request(
        url,
        data=body,
        method=method,
        headers={
            "apikey": key,
            "Authorization": f"Bearer {key}",
            "Content-Type": "application/json",
            "x-upsert": "true",
        },
    )
    with urlopen(request, timeout=30) as response:
        payload = response.read()
    return json.loads(payload.decode("utf-8")) if payload else None


def select_owner_user(base_url: str, service_key: str) -> str:
    configured = os.getenv("DND_PRIVATE_USER_ID", "").strip()
    if configured:
        return configured
    result = request_json(f"{base_url}/auth/v1/admin/users?page=1&per_page=200", service_key)
    users = result.get("users", []) if isinstance(result, dict) else result
    if not isinstance(users, list) or len(users) != 1:
        raise RuntimeError(
            "A unique account could not be selected. Set DND_PRIVATE_USER_ID to the intended Supabase user id."
        )
    user_id = users[0].get("id") if isinstance(users[0], dict) else None
    if not isinstance(user_id, str) or not user_id:
        raise RuntimeError("The selected Supabase account has no user id.")
    return user_id


def main() -> int:
    if len(sys.argv) != 2:
        raise RuntimeError("Usage: upload_dnd_private_past_exam.py <overlay.json>")
    base_url = os.getenv("SUPABASE_URL", "").rstrip("/")
    service_key = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "").strip()
    if not base_url or not service_key:
        raise RuntimeError("SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required.")
    overlay = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    papers = overlay.get("personal", {}).get("actualExamPapers")
    if not isinstance(papers, list) or len(papers) != 1:
        raise RuntimeError("The private DND overlay must contain exactly one exam paper.")
    if not isinstance(papers[0].get("questions"), list) or len(papers[0]["questions"]) != 12:
        raise RuntimeError("The private DND past exam must contain exactly 12 questions.")
    option_count = sum(len(question.get("options", [])) for question in papers[0]["questions"])
    if option_count != 90:
        raise RuntimeError(f"The private DND past exam must contain exactly 90 options, got {option_count}.")
    user_id = select_owner_user(base_url, service_key)
    object_path = f"user-overlays/{user_id}/dnd.json"
    object_url = f"{base_url}/storage/v1/object/{BUCKET}/{quote(object_path, safe='/')}"
    existing = {}
    try:
        existing = request_json(object_url, service_key) or {}
    except HTTPError as error:
        if error.code not in {400, 404}:
            raise
    personal = existing.get("personal")
    if not isinstance(personal, dict):
        personal = {}
    existing_papers = personal.get("actualExamPapers")
    if not isinstance(existing_papers, list):
        existing_papers = []
    new_paper = papers[0]
    existing_papers = [
        paper
        for paper in existing_papers
        if not (isinstance(paper, dict) and paper.get("id") == new_paper.get("id"))
    ]
    personal["actualExamPapers"] = [*existing_papers, new_paper]
    existing["personal"] = personal
    body = json.dumps(existing, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    request_json(object_url, service_key, method="POST", body=body)
    print("Uploaded the private DND past exam to exactly one signed-in user overlay.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
