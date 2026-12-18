import json
import os
import re
import re
import subprocess
import sys
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parents[1]
WEB_SITE = ROOT / "web" / "site"
OUTPUT_DIR = ROOT / "services" / ".exam-assets"
COURSES = ROOT / "courses"


def extract_via_node(source: Path, expression: str) -> dict:
    script = (
        "const fs=require('fs'),vm=require('vm');"
        "const window={};"
        f"vm.runInNewContext(fs.readFileSync({json.dumps(str(source))},'utf8'),{{window,console}});"
        f"process.stdout.write(JSON.stringify({expression}));"
    )
    result = subprocess.run(["node", "-e", script], check=False, capture_output=True)
    if result.returncode != 0:
        error = result.stderr.decode("utf-8", errors="replace").strip()
        raise RuntimeError(f"Could not extract {source.name}: {error or 'unknown Node.js error'}")
    return json.loads(result.stdout.decode("utf-8"))


def source_from_history(current: Path, *legacy_paths: str) -> Path:
    if current.is_file():
        return current
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    for legacy_path in legacy_paths:
        result = subprocess.run(
            ["git", "-C", str(ROOT), "show", f"e68ee21:{legacy_path}"],
            check=False,
            capture_output=True,
        )
        if result.returncode == 0:
            temp = OUTPUT_DIR / ("legacy-" + legacy_path.replace("/", "-"))
            temp.write_bytes(result.stdout)
            return temp
    raise RuntimeError(f"Could not find {current.name} locally or in the previous Git commit.")


def source_containing_from_file_history(path: str, marker: str) -> Path:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    result = subprocess.run(
        ["git", "-C", str(ROOT), "rev-list", "--all", "--", path],
        check=True,
        capture_output=True,
    )
    for revision in result.stdout.decode("utf-8").splitlines():
        content = subprocess.run(
            ["git", "-C", str(ROOT), "show", f"{revision}:{path}"],
            check=False,
            capture_output=True,
        )
        if content.returncode == 0 and marker.encode() in content.stdout:
            source = OUTPUT_DIR / "legacy-ai_vocabulary.js"
            source.write_bytes(content.stdout)
            return source
    raise RuntimeError(f"Could not find {marker} in the history of {path}.")


def extract_dnd(source: Path) -> dict:
    html = source.read_text(encoding="utf-8")
    script = (
        "const fs=require('fs'),vm=require('vm');"
        f"const html=fs.readFileSync({json.dumps(str(source))},'utf8');"
        "const window={};"
        "for(const id of ['core-data','mock-data']){"
        "const m=html.match(new RegExp('<script id=\"'+id+'\">([\\\\s\\\\S]*?)</script>'));"
        "if(m) vm.runInNewContext(m[1],{window,console});}"
        "process.stdout.write(JSON.stringify({questions:window.__QUESTION_DATA__,mocks:window.__MOCK_DATA__}));"
    )
    result = subprocess.run(["node", "-e", script], check=True, capture_output=True)
    return json.loads(result.stdout.decode("utf-8"))


def required_source_path(environment_name: str) -> Path:
    raw = os.getenv(environment_name, "").strip()
    if not raw:
        raise RuntimeError(f"{environment_name} is not set.")
    path = Path(raw).resolve()
    if not path.is_file():
        raise RuntimeError(f"Could not find encrypted source for {environment_name}.")
    return path


def extract_theory_test2(source: Path) -> dict:
    parser = ROOT / "services" / "parse_theory_test2.js"
    result = subprocess.run(
        ["node", str(parser), str(source)],
        check=True,
        capture_output=True,
    )
    return json.loads(result.stdout.decode("utf-8"))


def extract_theory_test2_extra(source: Path) -> dict:
    parser = ROOT / "services" / "parse_theory_test2_extra.js"
    result = subprocess.run(
        ["node", str(parser), str(source)],
        check=True,
        capture_output=True,
    )
    return json.loads(result.stdout.decode("utf-8"))


def extract_theory_test2_lecture12(source: Path) -> dict:
    parser = ROOT / "services" / "parse_theory_test2_lecture12.js"
    result = subprocess.run(
        ["node", str(parser), str(source)],
        check=True,
        capture_output=True,
    )
    return json.loads(result.stdout.decode("utf-8"))


def extract_pai_practice_exam(source: Path) -> dict:
    parser = ROOT / "services" / "parse_pai_practice_exam.js"
    result = subprocess.run(
        ["node", str(parser), str(source)],
        check=True,
        capture_output=True,
    )
    return json.loads(result.stdout.decode("utf-8"))


def extract_pai_extra_questions(source: Path) -> dict:
    parser = ROOT / "services" / "parse_pai_extra_questions.js"
    result = subprocess.run(
        ["node", str(parser), str(source)],
        check=True,
        capture_output=True,
    )
    return json.loads(result.stdout.decode("utf-8"))


def parse_pai_priority_source(markdown: str) -> list:
    pattern = re.compile(
        r"^### (\d+)\.\s+([^\n]+)\n([\s\S]*?)(?=^### \d+\.|^## Part|\Z)",
        re.MULTILINE,
    )
    questions = []
    for match in pattern.finditer(markdown):
        number = int(match.group(1))
        block = match.group(3)
        options = re.findall(
            r"^\* \*\*[A-Da-d]\)\*\* (.+)$", block, re.MULTILINE
        )
        if len(options) != 4:
            raise RuntimeError(
                f"PAI priority question {number} has {len(options)} options."
            )
        questions.append({
            "number": number,
            "prompt": match.group(2).strip(),
            "options": [option.strip() for option in options],
        })
    questions.sort(key=lambda item: item["number"])
    expected_numbers = list(range(1, len(questions) + 1))
    if [item["number"] for item in questions] != expected_numbers:
        raise RuntimeError("PAI priority question numbering is not continuous.")
    return questions


def build_pai_priority_exam(questions: list, markdown: str) -> dict:
    source_ids = [
        "PAI-ML-30",
        "PAI-ML-31",
        "PAI-ML-32",
        "PAI-ML-32",
        "PAI-ML-33",
        "PAI-ML-34",
        "PAI-ML-36",
        "PAI-ML-39",
        "PAI-S-53",
        "PAI-S-54",
        "PAI-S-55",
        "PAI-S-56",
        "PAI-S-58",
        "PAI-S-64",
        "PAI-S-66",
        "PAI-S-25",
        "PAI-S-28",
        "PAI-S-29",
        "PAI-S-30",
        "PAI-S-31",
        "PAI-S-32",
        "PAI-S-33",
        "PAI-S-34",
        "PAI-S-38",
        "PAI-S-39",
        "PAI-S-40",
        "PAI-S-44",
        "PAI-S-45",
        "PAI-S-46",
        "PAI-S-47",
        "PAI-S-48",
        "PAI-S-02",
        "PAI-S-03",
        "PAI-S-04",
        "PAI-S-05",
        "PAI-S-06",
        "PAI-S-09",
        "PAI-S-10",
        "PAI-S-15",
        "PAI-S-16",
        "PAI-S-17",
        "PAI-S-18",
        "PAI-S-19",
        "PAI-S-20",
        "PAI-S-21",
        "PAI-S-22",
    ]
    full_ids = [
        source_id.replace("PAI-ML-", "PAI-FULL-S-ML-").replace(
            "PAI-S-", "PAI-FULL-S-S-"
        )
        for source_id in source_ids
    ]
    by_id = {item["id"]: item for item in questions}
    missing = [source_id for source_id in full_ids if source_id not in by_id]
    if missing:
        raise RuntimeError(
            "PAI priority exam source questions are missing: " + ", ".join(missing)
        )
    exact_questions = parse_pai_priority_source(markdown)
    if len(exact_questions) != len(source_ids):
        raise RuntimeError(
            f"PAI priority source expected {len(source_ids)} questions, "
            f"found {len(exact_questions)}."
        )
    priority_questions = []
    for index, source_id in enumerate(full_ids, start=1):
        exact = exact_questions[index - 1]
        priority_questions.append({
            **by_id[source_id],
            "id": f"PAI-PRIORITY-{index:02d}",
            "scope": "pai-priority",
            "sourceNumber": index,
            "group": "pai-priority-wrong-answers",
            "tier": "A",
            "source": "pai-personal-wrong-answers-v1",
            "mockOnly": True,
            "prompt": exact["prompt"],
            "prompt_en": exact["prompt"],
            "pdfPrompt": exact["prompt"],
            "options": exact["options"],
            "options_en": exact["options"],
        })
    return {
        "questions": priority_questions,
        "mock": {
            "id": "pai-priority-wrong-answers",
            "label": "개인 오답 주요문제 시험지 (46문항)",
            "label_en": "Personal wrong-answer priority exam (46 questions)",
            "scope": "all",
            "kind": "extra",
            "minutes": 60,
            "pass": 28,
            "questions": [item["id"] for item in priority_questions],
        },
    }


def sanitize_hungarian_payload(payload: dict) -> dict:
    replacements = (
        ("A nevem Chanin. / Chanin vagyok.", "A nevem Shanel."),
        ("Dél-Koreából jöttem. Koreai vagyok.", "Francia vagyok."),
        ("Budapesten, Pesten élek.\n", ""),
        ("Diák vagyok. Az ELTE-n tanulok.", "Diák vagyok és egyetemen tanulok."),
        ("A nevem Chanin.", "A nevem Shanel."),
        ("Én lakom Chanin.", "Én lakom Shanel."),
        ("Chanin beszél.", "Shanel beszél."),
        ("찬인", "샤넬"),
        ("정찬인", "샤넬"),
        ("Koreai vagyok.", "Francia vagyok."),
        ("Harminchárom éves vagyok.", "Huszonöt éves vagyok."),
        ("Az ELTE-n tanulok.", "Egyetemen tanulok."),
        ("Mesterséges intelligenciát tanulok.\n", ""),
        ("Angolul, koreaiul és japánul beszélek.", "Angolul és franciául beszélek."),
        ("Angolul, koreaiul és japánul beszélek.\nMagyarul tanulok.", "Angolul és franciául beszélek.\nMagyarul tanulok."),
    )

    def clean(value):
        if isinstance(value, dict):
            return {key: clean(item) for key, item in value.items()}
        if isinstance(value, list):
            return [clean(item) for item in value]
        if isinstance(value, str):
            for old, new in replacements:
                value = value.replace(old, new)
            return value
        return value

    return clean(payload)


def merge_theory_test2(
    base: dict,
    addition: dict,
    extra: dict | None = None,
    lecture12: dict | None = None,
) -> dict:
    questions = base["questions"]
    mocks = base["mocks"]
    questions["questions"] = [
        item
        for item in questions["questions"]
        if item.get("source") != "professor-theory-test-2"
    ] + addition["questions"]
    mocks["mocks"] = [
        item
        for item in mocks["mocks"]
        if not item.get("id", "").startswith("t2-professor-")
        and not item.get("id", "").startswith("t2-category-")
    ] + addition["mocks"]
    questions["meta"]["theory_test2_questions"] = len(addition["questions"])
    questions["meta"]["theory_test2_source"] = "private professor example topics"
    if extra:
        questions["questions"] = [
            item
            for item in questions["questions"]
            if item.get("source") != "theory-test-2-extra-lectures"
        ] + extra["questions"]
        mocks["mocks"] = [
            item
            for item in mocks["mocks"]
            if not item.get("id", "").startswith("t2-extra-lecture-")
        ] + extra["mocks"]
        questions["meta"]["theory_test2_extra_questions"] = len(extra["questions"])
    if lecture12:
        questions["questions"] = [
            item
            for item in questions["questions"]
            if item.get("source") != "theory-test-2-lecture12-practice"
        ] + lecture12["questions"]
        mocks["mocks"] = [
            item
            for item in mocks["mocks"]
            if item.get("id") != "t2-extra-lecture-12"
        ] + [lecture12["mock"]]
        questions["meta"]["theory_test2_lecture12_questions"] = len(
            lecture12["questions"]
        )
    return base


def write_json(name: str, payload: dict) -> Path:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    path = OUTPUT_DIR / f"{name}.json"
    path.write_text(json.dumps(payload, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    return path


def extract_assignment_json(source: Path, prefix: str):
    text = source.read_text(encoding="utf-8").strip()
    marker = prefix
    if marker not in text:
        raise RuntimeError(f"Could not find {prefix} in {source.name}")
    value = text.split(marker, 1)[1].strip()
    if value.startswith("="):
        value = value[1:].strip()
    if value.endswith(";"):
        value = value[:-1].rstrip()
    return json.loads(value)


def upload(path: Path, supabase_url: str, service_key: str, bucket: str) -> None:
    url = f"{supabase_url.rstrip('/')}/storage/v1/object/{bucket}/{path.name}"
    request = Request(
        url,
        data=path.read_bytes(),
        method="POST",
        headers={
            "apikey": service_key,
            "Authorization": "Bearer " + service_key,
            "Content-Type": "application/json",
            "x-upsert": "true",
        },
    )
    try:
        with urlopen(request, timeout=30) as response:
            response.read()
    except (HTTPError, URLError, TimeoutError) as error:
        raise RuntimeError(f"Upload failed for {path.name}: {error}") from error


def download_json(
    name: str,
    supabase_url: str,
    service_key: str,
    bucket: str,
) -> dict:
    request = Request(
        f"{supabase_url.rstrip('/')}/storage/v1/object/{bucket}/{name}",
        headers={
            "apikey": service_key,
            "Authorization": "Bearer " + service_key,
        },
    )
    try:
        with urlopen(request, timeout=30) as response:
            payload = json.loads(response.read().decode("utf-8"))
    except (HTTPError, URLError, TimeoutError, json.JSONDecodeError) as error:
        raise RuntimeError(f"Download failed for {name}: {error}") from error
    if not isinstance(payload, dict):
        raise RuntimeError(f"Downloaded {name} is not a JSON object.")
    return payload


def main() -> int:
    ids_questions = required_source_path("IDS_QUESTIONS_SOURCE_PATH")
    ids_answers = required_source_path("IDS_SHORT_ANSWERS_SOURCE_PATH")
    pai_questions = required_source_path("PAI_QUESTIONS_SOURCE_PATH")
    hungarian_questions = required_source_path("HUNGARIAN_QUESTIONS_SOURCE_PATH")
    hungarian_exam_prep_path = os.getenv("HUNGARIAN_EXAM_PREP_SOURCE_PATH", "").strip()
    if not hungarian_exam_prep_path:
        raise RuntimeError("HUNGARIAN_EXAM_PREP_SOURCE_PATH is not set.")
    hungarian_exam_prep = Path(hungarian_exam_prep_path).resolve()
    if not hungarian_exam_prep.is_file():
        raise RuntimeError(f"Could not find {hungarian_exam_prep.name}.")
    dnd_source_path = os.getenv("DND_BASE_SOURCE_PATH", "").strip()
    if not dnd_source_path:
        raise RuntimeError("DND_BASE_SOURCE_PATH is not set.")
    dnd_source = Path(dnd_source_path).resolve()
    if not dnd_source.is_file():
        raise RuntimeError(f"Could not find {dnd_source.name}.")
    assets = {
        "ids": {
            "questions": extract_assignment_json(
                ids_questions,
                "window.__IDS_QUESTION_DATA__",
            ),
            "short_answers": extract_assignment_json(
                ids_answers,
                "window.__IDS_SHORT_ANSWERS__",
            ),
        },
        "pai": {
            "questions": extract_via_node(pai_questions, "window.__PAI_QUESTION_DATA__"),
            "mocks": extract_via_node(pai_questions, "window.__PAI_MOCK_DATA__"),
        },
        "hungarian": sanitize_hungarian_payload({
            "questions": extract_via_node(hungarian_questions, "window.__HUN_QUESTION_DATA__"),
            "mocks": extract_via_node(hungarian_questions, "window.__HUN_MOCK_DATA__"),
            "prep": extract_via_node(hungarian_exam_prep, "window.__HUN_EXAM_PREP__"),
        }),
        "dnd": extract_dnd(dnd_source),
    }
    pai_practice_source = os.getenv("PAI_PRACTICE_EXAM_SOURCE_PATH", "").strip()
    if not pai_practice_source:
        raise RuntimeError("PAI_PRACTICE_EXAM_SOURCE_PATH is not set.")
    pai_practice = extract_pai_practice_exam(Path(pai_practice_source).resolve())
    pai_extra_source = os.getenv("PAI_EXTRA_QUESTIONS_SOURCE_PATH", "").strip()
    if not pai_extra_source:
        raise RuntimeError("PAI_EXTRA_QUESTIONS_SOURCE_PATH is not set.")
    pai_extra = extract_pai_extra_questions(Path(pai_extra_source).resolve())
    pai_priority_source = os.getenv("PAI_PRIORITY_EXAM_SOURCE_PATH", "").strip()
    if not pai_priority_source:
        raise RuntimeError("PAI_PRIORITY_EXAM_SOURCE_PATH is not set.")
    pai_priority = build_pai_priority_exam(
        pai_practice["questions"],
        Path(pai_priority_source).resolve().read_text(encoding="utf-8"),
    )
    assets["pai"]["questions"]["questions"] = [
        item
        for item in assets["pai"]["questions"]["questions"]
        if item.get("source") != "pai-practice-exam-markdown"
        and item.get("source") != "pai-ai-generated-lecture-extra"
        and item.get("source") != "pai-personal-wrong-answers-v1"
    ] + pai_practice["questions"] + pai_extra["questions"] + pai_priority["questions"]
    assets["pai"]["mocks"]["mocks"] = (
        [pai_practice["mock"]]
        + pai_practice["topicMocks"]
        + [pai_extra["mock"]]
        + [pai_priority["mock"]]
    )
    assets["pai"]["questions"]["meta"]["full_practice_questions"] = len(
        pai_practice["questions"]
    )
    assets["pai"]["questions"]["meta"]["lecture_extra_questions"] = len(
        pai_extra["questions"]
    )
    assets["pai"]["questions"]["meta"]["priority_wrong_answer_questions"] = len(
        pai_priority["questions"]
    )
    theory_test2_source = os.getenv("THEORY_TEST2_SOURCE_PATH", "").strip()
    theory_test2_extra_source = os.getenv("THEORY_TEST2_EXTRA_SOURCE_PATH", "").strip()
    theory_test2_lecture12_source = os.getenv(
        "THEORY_TEST2_LECTURE12_SOURCE_PATH", ""
    ).strip()
    theory_test2_extra = (
        extract_theory_test2_extra(Path(theory_test2_extra_source).resolve())
        if theory_test2_extra_source
        else None
    )
    theory_test2_lecture12 = (
        extract_theory_test2_lecture12(
            Path(theory_test2_lecture12_source).resolve()
        )
        if theory_test2_lecture12_source
        else None
    )
    if theory_test2_source:
        assets["dnd"] = merge_theory_test2(
            assets["dnd"],
            extract_theory_test2(Path(theory_test2_source).resolve()),
            theory_test2_extra,
            theory_test2_lecture12,
        )
    else:
        print("Theory test 2 upload skipped: THEORY_TEST2_SOURCE_PATH is not set.")
    ai_source_path = os.getenv("AIHE_SOURCE_PATH", "").strip()
    try:
        ai_vocabulary = (
            Path(ai_source_path).resolve()
            if ai_source_path
            else source_containing_from_file_history(
                "web/site/ai_vocabulary.js",
                "var terms = [",
            )
        )
        assets["aihe"] = extract_via_node(ai_vocabulary, "window.__AI_VOCAB_DATA__")
    except RuntimeError as error:
        print(f"AIHE upload skipped: {error}")
        print("Set AIHE_SOURCE_PATH to update the private AI vocabulary object.")

    supabase_url = os.getenv("SUPABASE_URL", "").strip()
    service_key = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "").strip()
    bucket = os.getenv("EXAM_ASSET_BUCKET", "dnd-private-exams").strip()

    if not supabase_url or not service_key:
        print("Local JSON was generated, but Supabase upload was skipped.")
        print("Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY, then rerun this script.")
        return 2

    if not theory_test2_source:
        existing_dnd = download_json("dnd.json", supabase_url, service_key, bucket)
        existing_questions = [
            item
            for item in existing_dnd.get("questions", {}).get("questions", [])
            if item.get("source") == "professor-theory-test-2"
        ]
        existing_mocks = [
            item
            for item in existing_dnd.get("mocks", {}).get("mocks", [])
            if item.get("id", "").startswith("t2-professor-")
            or item.get("id", "").startswith("t2-category-")
        ]
        if not existing_questions or not existing_mocks:
            raise RuntimeError(
                "Existing Supabase DND data is missing the private Theory test 2 pack."
            )
        assets["dnd"] = merge_theory_test2(
            assets["dnd"],
            {"questions": existing_questions, "mocks": existing_mocks},
            theory_test2_extra,
            theory_test2_lecture12,
        )

    paths = {name: write_json(name, payload) for name, payload in assets.items()}
    for path in paths.values():
        upload(path, supabase_url, service_key, bucket)
        print(f"Uploaded {path.name}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
