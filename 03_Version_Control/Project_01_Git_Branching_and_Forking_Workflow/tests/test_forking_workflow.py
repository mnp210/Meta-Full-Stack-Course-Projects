import shutil
import tempfile
import unittest
from pathlib import Path

from src.forking_workflow import execute_forking_workflow, run_git


class TestForkingWorkflow(unittest.TestCase):
    def setUp(self):
        self.temp_dir = Path(tempfile.mkdtemp(prefix="git_fork_test_"))

    def tearDown(self):
        shutil.rmtree(self.temp_dir, ignore_errors=True)

    def test_forking_branch_and_merge_history(self):
        result = execute_forking_workflow(self.temp_dir)
        fork_repo = result["fork_repo"]

        self.assertTrue((fork_repo / "class.md").exists())
        self.assertTrue((fork_repo / "notes.md").exists())
        self.assertIn("Contributor: Student Developer", (fork_repo / "class.md").read_text(encoding="utf-8"))

        commit_count = int(run_git(["rev-list", "--count", "HEAD"], fork_repo))
        self.assertEqual(commit_count, 3)

        branches = run_git(["branch"], fork_repo)
        self.assertIn("* main", branches)
        self.assertIn("add-student-profile", branches)


if __name__ == "__main__":
    unittest.main()
