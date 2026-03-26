import sys
from agents import planner, generator, evaluator

MAX_ITERATIONS = 3


def run(user_prompt: str):
    print("=== 步驟 1：Planner 展開規格 ===")
    planner.run(user_prompt)
    print("規格已儲存到 workspace/spec.md\n")

    for i in range(1, MAX_ITERATIONS + 1):
        print(f"=== 步驟 2：Generator 建立應用（第 {i} 次）===")
        output_dir = generator.run(iteration=i)
        print(f"應用已建立於 {output_dir}\n")

        print(f"=== 步驟 3：Evaluator 評審（第 {i} 次）===")
        passed, review = evaluator.run(iteration=i)

        if passed:
            print(f"✓ 評審通過！最終版本：{output_dir}")
            break
        else:
            print(f"✗ 評審未通過，Generator 將根據意見修正...\n")
            print(f"評審摘要：{review[:200]}...\n")
    else:
        print(f"已達最大迭代次數，最終版本：workspace/output/v{MAX_ITERATIONS}")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("用法：uv run main.py \"你的需求描述\"")
        sys.exit(1)
    run(sys.argv[1])
