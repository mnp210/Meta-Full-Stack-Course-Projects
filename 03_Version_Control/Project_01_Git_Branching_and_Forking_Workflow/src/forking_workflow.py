import subprocess
import sys
from pathlib import Path


def run_git(args, cwd):
    result = subprocess.run(
        ["git", *args],
        cwd=str(cwd),
        capture_output=True,
        text=True,
        check=True,
    )
    return result.stdout.strip()


def execute_forking_workflow(workspace_root: Path):
    """Simulate an upstream repo, fork/clone, feature branch, and fast-forward/3-way merge."""
    upstream = workspace_root / "upstream_m3l2.git"
    fork_repo = workspace_root / "fork_workspace"

    for p in (upstream, fork_repo):
        if p.exists():
            import shutil
            shutil.rmtree(p)

    workspace_root.mkdir(parents=True, exist_ok=True)
    run_git(["init", "--bare", "--initial-branch=main", str(upstream)], workspace_root)

    # Seed upstream via temporary staging clone
    seed_dir = workspace_root / "_seed"
    if seed_dir.exists():
        import shutil
        shutil.rmtree(seed_dir)
    run_git(["clone", str(upstream), str(seed_dir)], workspace_root)
    run_git(["config", "user.name", "Meta Instructor"], seed_dir)
    run_git(["config", "user.email", "instructor@example.com"], seed_dir)
    run_git(["config", "commit.gpgsign", "false"], seed_dir)
    run_git(["checkout", "-B", "main"], seed_dir)

    (seed_dir / "class.md").write_text("# Meta Version Control Forking Lab\n", encoding="utf-8")
    run_git(["add", "class.md"], seed_dir)
    run_git(["commit", "-m", "chore: initialize m3l2_forking_lab"], seed_dir)
    run_git(["push", "-u", "origin", "main"], seed_dir)

    # Student clones fork and creates feature branch
    run_git(["clone", str(upstream), str(fork_repo)], workspace_root)
    run_git(["config", "user.name", "Student Developer"], fork_repo)
    run_git(["config", "user.email", "student@example.com"], fork_repo)
    run_git(["config", "commit.gpgsign", "false"], fork_repo)
    run_git(["checkout", "-b", "add-student-profile"], fork_repo)

    (fork_repo / "class.md").write_text(
        "# Meta Version Control Forking Lab\n\n- Contributor: Student Developer\n",
        encoding="utf-8",
    )
    (fork_repo / "notes.md").write_text(
        "## Branching Notes\nCreated feature branch `add-student-profile`.\n",
        encoding="utf-8",
    )
    run_git(["add", "class.md", "notes.md"], fork_repo)
    run_git(["commit", "-m", "feat: add student profile and branching notes"], fork_repo)

    # Merge feature branch back into main
    run_git(["checkout", "main"], fork_repo)
    run_git(["merge", "--no-ff", "add-student-profile", "-m", "merge: integrate add-student-profile"], fork_repo)
    log_output = run_git(["log", "--oneline", "--graph", "--all"], fork_repo)
    branches = run_git(["branch", "-a"], fork_repo)

    return {
        "upstream": upstream,
        "fork_repo": fork_repo,
        "log": log_output,
        "branches": branches,
    }


if __name__ == "__main__":
    project_root = Path(__file__).resolve().parent.parent
    lab_dir = project_root / ".lab_workspace"
    summary = execute_forking_workflow(lab_dir)
    print("=== Forking & Branching Workflow Completed ===")
    print(summary["log"])
    sys.exit(0)
