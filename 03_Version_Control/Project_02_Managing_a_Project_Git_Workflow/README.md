# Managing a Project — Git Collaboration & Conflict Resolution

## 1. Project Title
Managing a Project with Git (`m4l1_managing_a_project`)

## 2. Original Coursera Course
**Course 03:** Version Control (Meta Full Stack Developer Specialization)

## 3. Original Assignment Title
*Managing a Project (`m4l1_managing_a_project`)* (Verified Graded Lab; simulated locally with a bare origin repository)

## 4. Project Objective
Demonstrate end-to-end team Git collaboration: configuring `.gitignore`, pushing from one developer clone, creating a deliberate conflicting change in a second clone, detecting the merge conflict on `git pull`, resolving it cleanly, and pushing the reconciled commit.

## 5. Concepts Learned
- Multi-clone collaboration against a shared bare remote (`origin`).
- Enforcing `.gitignore` rules for log and environment files.
- Triggering, detecting, and resolving three-way merge conflicts.
- Auditing commit history via `git rev-list` and `git log --oneline`.

## 6. Technology Stack
- Git CLI
- Python 3 (`subprocess`, `pathlib`, `unittest`)

## 7. Features
- Automated two-developer (`Alice` and `Bob`) workflow simulation.
- Verifies `.gitignore` ignores `debug.log` so `git status` remains clean.
- Automated `unittest` assertion that conflict markers (`<<<<<<<`) are removed and all 4 commits are preserved.

## 8. Folder Structure
```text
Project_02_Managing_a_Project_Git_Workflow/
├── src/
│   └── manage_project_workflow.py
├── tests/
│   └── test_managing_project.py
├── .gitignore
└── README.md
```

## 9. Installation Instructions
Requires Git and Python 3.8+ (uses standard library only).

## 10. Execution Instructions
```bash
python src/manage_project_workflow.py
```

## 11. Testing Instructions
```bash
python -m unittest discover -s tests -v
```

## 12. Screenshots
CLI-based Git workflow; sample execution output is documented below.

## 13. Example Inputs and Outputs
```text
Conflict detected and resolved: True
Ignored debug.log clean status: ''

Commit History:
... fix: resolve menu.txt merge conflict
... feat: rename and price Bruschetta
... feat: add price to Bruschetta
... chore: initial project structure and menu
```

## 14. Implementation Explanation
Both clones modify line 2 of `menu.txt` independently. Pulling in `bob_repo` triggers a non-zero exit code with `CONFLICT`, after which the script writes the reconciled version, stages it, creates the merge commit, and pushes to `origin`.

## 15. Challenges Encountered
Modern Git defaults (`pull.rebase` or `init.defaultBranch`) vary across user machines; solved by passing `--no-rebase` on `git pull` and explicitly creating `main` (`git checkout -b main`).

## 16. Possible Future Improvements
- Add a demonstration of `git revert` and `git tag` release markers.
