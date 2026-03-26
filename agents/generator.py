import subprocess
from pathlib import Path

BASE_DIR = Path(__file__).parent.parent
PROMPT_FILE = BASE_DIR / "prompts" / "generator_system.md"
WORKSPACE_DIR = BASE_DIR / "workspace"


def run(iteration: int = 1) -> Path:
    """
    讀取 Planner 的規格（或 Evaluator 的修改意見），產生完整應用
    iteration 表示這是第幾次嘗試
    回傳產出的專案目錄路徑
    """
    system_prompt = PROMPT_FILE.read_text(encoding="utf-8")
    spec = (WORKSPACE_DIR / "spec.md").read_text(encoding="utf-8")

    if iteration == 1:
        user_prompt = f"規格：\n{spec}"
    else:
        review = (WORKSPACE_DIR / "review.md").read_text(encoding="utf-8")
        user_prompt = f"規格：\n{spec}\n\n評審意見（請修正）：\n{review}"

    # Generator 直接在此目錄建立專案檔案
    output_dir = WORKSPACE_DIR / "output" / f"v{iteration}"
    output_dir.mkdir(parents=True, exist_ok=True)

    result = subprocess.run(
        ["claude", "-p", user_prompt,
         "--system-prompt", system_prompt,
         "--allowedTools", "write,read,shell"],
        capture_output=True,
        text=True,
        encoding="utf-8",
        cwd=output_dir  # Generator 在這個目錄工作，檔案直接建立在這裡
    )

    if result.returncode != 0:
        raise RuntimeError(f"Generator 執行失敗：\n{result.stderr}")

    return output_dir
