import subprocess
from pathlib import Path

BASE_DIR = Path(__file__).parent.parent
PROMPT_FILE = BASE_DIR / "prompts" / "planner_system.md"
WORKSPACE_DIR = BASE_DIR / "workspace"


def run(user_prompt: str) -> str:
    """
    接收使用者的一句話，展開成完整產品規格
    使用 Claude，因為它擅長高層次規劃
    """
    system_prompt = PROMPT_FILE.read_text(encoding="utf-8")

    result = subprocess.run(
        ["claude", "-p", f"使用者需求：{user_prompt}",
         "--system-prompt", system_prompt],
        capture_output=True,
        text=True,
        encoding="utf-8"
    )

    if result.returncode != 0:
        raise RuntimeError(f"Planner 執行失敗：\n{result.stderr}")

    WORKSPACE_DIR.mkdir(parents=True, exist_ok=True)
    spec_path = WORKSPACE_DIR / "spec.md"
    spec_path.write_text(result.stdout, encoding="utf-8")

    return result.stdout
