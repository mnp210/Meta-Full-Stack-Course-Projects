# Git Branching and Forking Workflow

## 1. Project Title
Git Branching and Forking Workflow (`m3l2_forking_lab`)

## 2. Original Coursera Course
**Course 03:** Version Control (Meta Full Stack Developer Specialization)

## 3. Original Assignment Title
*Forking Lab (`m3l2_forking_lab`)* (Verified Course 3 Lab; remote Coursera classroom repo replaced with an isolated local bare-remote reproduction)

## 4. Project Objective
Automate and verify a complete Git forking, cloning, feature-branching, committing, and `--no-ff` merging workflow using real Git CLI commands against a local bare upstream repository.

## 5. Concepts Learned
- Bare remote repositories (`git init --bare`) vs working clones (`git clone`).
- Creating and switching feature branches (`git checkout -b`).
- Staging, committing, and preserving merge commits with `--no-ff`.
- Inspecting commit graphs (`git log --oneline --graph --all`).

## 6. Technology Stack
- Git CLI
- Python 3 (`subprocess`, `pathlib`, `unittest`)

## 7. Features
- Reproducible local upstream + fork simulation in `.lab_workspace/` (gitignored to avoid nested `.git` repository issues).
- Automated `unittest` suite verifying commit count, branch topology, and merged file contents.

## 8. Folder Structure
```text
Project_01_Git_Branching_and_Forking_Workflow/
├── src/
│   └── forking_workflow.py
├── tests/
│   └── test_forking_workflow.py
├── .gitignore
└── README.md
```

## 9. Installation Instructions
Requires Git and Python 3.8+ (uses standard library only; no `pip` packages needed).

## 10. Execution Instructions
```bash
python src/forking_workflow.py
```

## 11. Testing Instructions
```bash
python -m unittest discover -s tests -v
```

## 12. Screenshots
CLI-based Git workflow; sample commit graph output is shown below.

## 13. Example Inputs and Outputs
```text
=== Forking & Branching Workflow Completed ===
*   7a1b2c3 merge: integrate add-student-profile
|\
| * 4d5e6f7 feat: add student profile and branching notes
|/
* 1a2b3c4 chore: initialize m3l2_forking_lab
```

## 14. Implementation Explanation
`execute_forking_workflow` creates a bare upstream repository, seeds an initial `main` commit, clones the fork, creates `add-student-profile`, commits changes, and merges back into `main` using `--no-ff` so the feature branch history remains visible in the DAG.

## 15. Challenges Encountered
Historical Coursera lab repositories (`Meta-Front-End-Developer-PC/m3l2_forking_lab`) are unavailable publicly, and nested `.git` folders break parent Git tracking. Resolved by building a reproducible local bare-remote generator inside `.lab_workspace/` excluded via `.gitignore`.

## 16. Possible Future Improvements
- Add interactive mode demonstrating `git rebase` vs `git merge`.
- Simulate pull-request diff generation (`git diff main...add-student-profile`).
