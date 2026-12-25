import shutil
import subprocess
from pathlib import Path


def run_git(args, cwd, check=True):
    return subprocess.run(
        ["git", *args],
        cwd=str(cwd),
        capture_output=True,
        text=True,
        check=check,
    )


def run_project_management_workflow(workspace_root: Path):
    """Simulate two-developer Git collaboration with .gitignore, conflict creation, and resolution."""
    remote = workspace_root / "origin_m4l1.git"
    dev_alice = workspace_root / "alice_repo"
    dev_bob = workspace_root / "bob_repo"

    for p in (remote, dev_alice, dev_bob):
        if p.exists():
            shutil.rmtree(p)

    workspace_root.mkdir(parents=True, exist_ok=True)
    run_git(["init", "--bare", "--initial-branch=main", str(remote)], workspace_root)

    # Alice initializes project with .gitignore and menu.txt
    run_git(["clone", str(remote), str(dev_alice)], workspace_root)
    run_git(["config", "user.name", "Alice"], dev_alice)
    run_git(["config", "user.email", "alice@example.com"], dev_alice)
    run_git(["config", "commit.gpgsign", "false"], dev_alice)
    run_git(["checkout", "-B", "main"], dev_alice)

    (dev_alice / ".gitignore").write_text("*.log\n.env\n", encoding="utf-8")
    (dev_alice / "menu.txt").write_text("1. Greek Salad\n2. Bruschetta\n", encoding="utf-8")
    (dev_alice / "debug.log").write_text("should be ignored\n", encoding="utf-8")

    run_git(["add", ".gitignore", "menu.txt"], dev_alice)
    run_git(["commit", "-m", "chore: initial project structure and menu"], dev_alice)
    run_git(["push", "-u", "origin", "main"], dev_alice)

    # Bob clones the same remote
    run_git(["clone", str(remote), str(dev_bob)], workspace_root)
    run_git(["config", "user.name", "Bob"], dev_bob)
    run_git(["config", "user.email", "bob@example.com"], dev_bob)
    run_git(["config", "commit.gpgsign", "false"], dev_bob)

    # Alice updates line 2 and pushes
    (dev_alice / "menu.txt").write_text("1. Greek Salad\n2. Bruschetta ($8.50)\n", encoding="utf-8")
    run_git(["add", "menu.txt"], dev_alice)
    run_git(["commit", "-m", "feat: add price to Bruschetta"], dev_alice)
    run_git(["push", "origin", "main"], dev_alice)

    # Bob updates the same line locally and pulls -> produces a real merge conflict
    (dev_bob / "menu.txt").write_text("1. Greek Salad\n2. Roasted Bruschetta ($9.00)\n", encoding="utf-8")
    run_git(["add", "menu.txt"], dev_bob)
    run_git(["commit", "-m", "feat: rename and price Bruschetta"], dev_bob)

    pull_res = run_git(["pull", "--no-rebase", "origin", "main"], dev_bob, check=False)
    conflict_detected = pull_res.returncode != 0 and "CONFLICT" in (pull_res.stdout + pull_res.stderr)

    # Bob resolves conflict cleanly and pushes
    (dev_bob / "menu.txt").write_text(
        "1. Greek Salad\n2. Roasted Bruschetta ($9.00)\n",
        encoding="utf-8",
    )
    run_git(["add", "menu.txt"], dev_bob)
    run_git(["commit", "-m", "fix: resolve menu.txt merge conflict"], dev_bob)
    run_git(["push", "origin", "main"], dev_bob)

    ignored_status = run_git(["status", "--short"], dev_alice).stdout.strip()
    final_log = run_git(["log", "--oneline"], dev_bob).stdout.strip()

    return {
        "conflict_detected": conflict_detected,
        "alice_status": ignored_status,
        "bob_log": final_log,
        "bob_repo": dev_bob,
    }


if __name__ == "__main__":
    root = Path(__file__).resolve().parent.parent / ".lab_workspace"
    res = run_project_management_workflow(root)
    print("Conflict detected and resolved:", res["conflict_detected"])
    print("Ignored debug.log clean status:", repr(res["alice_status"]))
    print("\nCommit History:\n" + res["bob_log"])
