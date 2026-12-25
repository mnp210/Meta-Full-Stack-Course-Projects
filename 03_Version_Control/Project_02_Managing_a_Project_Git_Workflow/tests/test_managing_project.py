import shutil
import tempfile
import unittest
from pathlib import Path

from src.manage_project_workflow import run_git, run_project_management_workflow


class TestManagingProjectWorkflow(unittest.TestCase):
    def setUp(self):
        self.temp_dir = Path(tempfile.mkdtemp(prefix="git_manage_test_"))

    def tearDown(self):
        shutil.rmtree(self.temp_dir, ignore_errors=True)

    def test_conflict_resolution_and_gitignore(self):
        result = run_project_management_workflow(self.temp_dir)
        self.assertTrue(result["conflict_detected"])
        self.assertEqual(result["alice_status"], "")

        resolved_menu = (result["bob_repo"] / "menu.txt").read_text(encoding="utf-8")
        self.assertNotIn("<<<<<<<", resolved_menu)
        self.assertIn("Roasted Bruschetta ($9.00)", resolved_menu)

        count = int(run_git(["rev-list", "--count", "HEAD"], result["bob_repo"]).stdout.strip())
        self.assertEqual(count, 4)


if __name__ == "__main__":
    unittest.main()
