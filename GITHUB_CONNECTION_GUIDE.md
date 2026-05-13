# 🔗 GitHub Setup Guide - Connect Project to Repository

This guide explains **step by step** how to connect this Bakery Shop project to GitHub and push your code so others can collaborate.

---

## 📋 Before You Start

✅ You must have:
- Git installed on your computer
- A GitHub account
- The repository URL: `https://github.com/Youssefwae145/bakery-shop.git`
- Permission to push to this repository

---

## 🚀 Quick Setup (Copy & Paste)

### If This is the FIRST TIME:

Open PowerShell in the project root and run these commands one by one:

```powershell
# 1. Initialize git repository
git init

# 2. Add all files to git
git add .

# 3. Create first commit
git commit -m "Initial commit - Bakery Shop project setup"

# 4. Add remote repository link
git remote add origin https://github.com/Youssefwae145/bakery-shop.git

# 5. Rename branch to main (GitHub default)
git branch -M main

# 6. Push to GitHub
git push -u origin main
```

### If Already Connected:

Just push your changes:

```powershell
git add .
git commit -m "Your message here"
git push
```

---

## 📚 Step-by-Step Detailed Explanation

### Step 1: Initialize Git Repository

```powershell
git init
```

**What it does:**
- Creates a hidden `.git` folder in your project
- Marks your folder as a Git repository
- Enables version control

**You should see:**
```
Initialized empty Git repository in d:\Study\Zip project\bakry shop\.git\
```

---

### Step 2: Configure Git (Optional but Recommended)

```powershell
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

**What it does:**
- Tells Git who is making commits
- This info shows in GitHub history
- Use `--global` to apply to all repositories

---

### Step 3: Check Status

```powershell
git status
```

**What it shows:**
- Untracked files (not yet added to git)
- Modified files (changed but not committed)
- Ready to commit files

**Example output:**
```
On branch master

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        .env
        backend/
        frontend/
        package.json
        README.md
        FRONTEND_CODE_EXAMPLES.md
        BACKEND_CODE_EXAMPLES.md

nothing added to commit but untracked files
```

---

### Step 4: Add All Files

```powershell
git add .
```

**What it does:**
- Stages all files for commit
- Prepares them to be saved in git history
- The `.` means "all files in current directory and subdirectories"

**Alternative options:**
```powershell
git add .                    # Add all files
git add README.md            # Add specific file
git add backend/             # Add specific folder
git add *.js                 # Add all .js files
```

**Check what's staged:**
```powershell
git status
```

Should show:
```
Changes to be committed:
  new file:   .env
  new file:   backend/package.json
  new file:   frontend/package.json
  ...
```

---

### Step 5: Create First Commit

```powershell
git commit -m "Initial commit - Bakery Shop project setup"
```

**What it does:**
- Saves all staged files to git history
- The message describes what changed
- `-m` flag specifies the message

**Good commit messages:**
```
git commit -m "Initial commit"
git commit -m "Add authentication system"
git commit -m "Fix product deletion bug"
git commit -m "Update styling for responsive design"
```

**Bad commit messages:**
```
git commit -m "fix"              # Too vague
git commit -m "stuff"            # Not descriptive
git commit -m "asdfasdf"         # Meaningless
```

---

### Step 6: Add Remote Repository

```powershell
git remote add origin https://github.com/Youssefwae145/bakery-shop.git
```

**What it does:**
- Links your local repository to GitHub
- `origin` is the default name for main remote
- URL is the GitHub repository address

**Replace the URL with your repository URL!**

**Verify it was added:**
```powershell
git remote -v
```

Should show:
```
origin  https://github.com/Youssefwae145/bakery-shop.git (fetch)
origin  https://github.com/Youssefwae145/bakery-shop.git (push)
```

---

### Step 7: Rename Branch to Main

```powershell
git branch -M main
```

**What it does:**
- Renames default branch from `master` to `main`
- GitHub uses `main` as default (modern standard)

**Check current branch:**
```powershell
git branch
```

Should show:
```
* main
```

---

### Step 8: Push to GitHub

```powershell
git push -u origin main
```

**What it does:**
- Uploads your commits to GitHub
- `-u` sets `origin main` as default for future pushes
- Now your code is on GitHub!

**First time? GitHub may ask for authentication:**
- Sign in with your GitHub account
- Or create a Personal Access Token if needed

**After first push, just use:**
```powershell
git push
```

---

## 🔄 Workflow for Future Changes

### When you make changes, repeat this process:

```powershell
# 1. Check what changed
git status

# 2. Stage changes
git add .

# 3. Commit with message
git commit -m "What you changed"

# 4. Push to GitHub
git push
```

---

## 📌 Useful Git Commands

```powershell
# ========================
# View History
# ========================

git log                      # Show all commits
git log --oneline           # Show commits in short format
git log --graph --oneline --all  # Show commit tree


# ========================
# Undo Changes
# ========================

git diff                    # Show changes before staging
git restore <file>          # Undo changes in working directory
git restore --staged <file> # Unstage a file
git reset HEAD~1            # Undo last commit (keep changes)
git revert <commit-hash>    # Create new commit that undoes previous commit


# ========================
# Branching
# ========================

git branch                  # List branches
git branch <branch-name>    # Create new branch
git checkout <branch-name>  # Switch to branch
git checkout -b <branch-name>  # Create and switch to new branch
git merge <branch-name>     # Merge another branch into current branch


# ========================
# Other
# ========================

git clone <url>             # Copy repository from GitHub
git pull                    # Download latest changes from GitHub
git remote -v               # Show remote repositories
```

---

## 👥 For Collaborators (People You Invite)

If you invite others to work on this project, they should follow these steps:

### First Time Clone:

```powershell
# 1. Choose where to put the project
cd "d:\Study"

# 2. Clone repository from GitHub
git clone https://github.com/Youssefwae145/bakery-shop.git

# 3. Enter project folder
cd bakery_shop

# 4. Install dependencies
npm install
cd backend && npm install && cd ..
cd frontend && npm install && cd ..

# 5. Start the project
npm run run-all
```

### After Cloning (Pull Latest Changes):

```powershell
# 1. Go to project folder
cd bakery_shop

# 2. Pull latest changes from GitHub
git pull

# 3. Install any new dependencies
npm install
```

---

## 🔐 Authentication Methods

### Method 1: HTTPS (Easier)

```powershell
git remote add origin https://github.com/Youssefwae145/bakery-shop.git
```

**Pros:** Simple, works everywhere
**Cons:** Asks for password each time (unless cached)

### Method 2: SSH (More Secure)

```powershell
git remote add origin git@github.com:Youssefwae145/bakery-shop.git
```

**Pros:** No password needed, more secure
**Cons:** Need to setup SSH keys

**Setup SSH (one time):**
1. Generate key: `ssh-keygen -t ed25519 -C "your.email@example.com"`
2. Press Enter for all prompts (keep defaults)
3. Add key to GitHub: https://github.com/settings/keys
4. Paste contents of `~/.ssh/id_ed25519.pub`

---

## ⚠️ Common Issues & Solutions

### Issue: "fatal: not a git repository"

**Solution:** Run `git init` first

```powershell
git init
```

---

### Issue: "error: src refspec main does not match any"

**Solution:** Make sure you have commits first

```powershell
git add .
git commit -m "Initial commit"
```

---

### Issue: "fatal: 'origin' does not appear to be a 'git' repository"

**Solution:** Add remote first

```powershell
git remote add origin https://github.com/Youssefwae145/bakery-shop.git
```

---

### Issue: "permission denied" on push

**Solution:** 
- Check you have permission to push
- Verify your credentials are correct
- Ask repository owner for access

---

### Issue: Node_modules too large warning

**Solution:** Add `.gitignore` file (prevents pushing huge folders)

Create file: `.gitignore`
```
node_modules/
.env
.DS_Store
*.log
build/
dist/
```

Then:
```powershell
git add .gitignore
git commit -m "Add gitignore"
git push
```

---

## 📊 Complete First-Time Setup Checklist

```
✅ Step 1: git init
✅ Step 2: git config (optional)
✅ Step 3: git status (check files)
✅ Step 4: git add .
✅ Step 5: git commit -m "message"
✅ Step 6: git remote add origin <url>
✅ Step 7: git branch -M main
✅ Step 8: git push -u origin main
✅ Step 9: Verify on GitHub.com
✅ Step 10: Share with collaborators
```

---

## 🎯 After Setup

**For you:**
```powershell
# Make changes, then:
git add .
git commit -m "Your changes"
git push
```

**For collaborators:**
```powershell
# Before working:
git pull

# Make changes, then:
git add .
git commit -m "Your changes"
git push
```

---

## 📖 Learn More

- Official Git Guide: https://git-scm.com/doc
- GitHub Help: https://docs.github.com
- Interactive Git Tutorial: https://learngitbranching.js.org/

---

**You're ready to collaborate! 🎉**
