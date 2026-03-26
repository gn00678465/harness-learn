import re
import subprocess
from pathlib import Path

BASE_DIR = Path(__file__).parent.parent
PROMPT_FILE = BASE_DIR / "prompts" / "evaluator_system.md"
WORKSPACE_DIR = BASE_DIR / "workspace"


def run(iteration: int = 1) -> tuple[bool, str]:
    """
    讀取 Generator 的整個專案目錄，嚴格評審
    回傳 (是否通過, 評審內容)
    使用 Copilot（OpenAI 模型），避免球員兼裁判
    """
    system_prompt = PROMPT_FILE.read_text(encoding="utf-8")
    output_dir = WORKSPACE_DIR / "output" / f"v{iteration}"

    if not output_dir.exists():
        raise FileNotFoundError(f"找不到 Generator 的產出目錄：{output_dir}")

    # 讓 Evaluator 知道整個專案的位置，自行讀取所有相關檔案
    full_prompt = (
        f"{system_prompt}\n\n"
        f"專案位置：{output_dir.resolve()}\n\n"
        f"請讀取專案中的所有檔案後進行評審。"
    )

    result = subprocess.run(
        ["copilot", "-p", full_prompt,
         "--model", "gpt-4.1",
         "--silent",
         "--allow-all"],
        capture_output=True,
        text=True,
        encoding="utf-8"
    )

    if result.returncode != 0:
        raise RuntimeError(f"Evaluator 執行失敗：\n{result.stderr}")

    review = result.stdout

    # 使用 VERDICT: PASS/FAIL 格式解析，對應 evaluator_system.md 的強制輸出格式
    match = re.search(r"VERDICT:\s*(PASS|FAIL)", review)
    if not match:
        raise ValueError(f"Evaluator 未回傳 VERDICT，原始回應：\n{review[:300]}")

    passed = match.group(1) == "PASS"

    (WORKSPACE_DIR / "review.md").write_text(review, encoding="utf-8")

    return passed, review
