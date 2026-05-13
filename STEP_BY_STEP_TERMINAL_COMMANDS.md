# 🚀 EXECUTE THESE COMMANDS IN ORDER - Step by Step

**IMPORTANT:** Copy and paste EACH command one at a time into PowerShell. Don't copy all at once!

---

## ✅ Step 1: Navigate to Project

Copy and paste this:
```powershell
cd "d:\Study\Zip project\bakry shop"
```

Press **Enter**

---

## ✅ Step 2: Check Git Status

Copy and paste this:
```powershell
git status
```

Press **Enter**

**You should see:**
```
On branch main
Changes to be committed:
  ...many files...
```

---

## ✅ Step 3: View Remote Connection

Copy and paste this:
```powershell
git remote -v
```

Press **Enter**

**You should see:**
```
origin  https://github.com/Youssefwae145/bakery-shop.git (fetch)
origin  https://github.com/Youssefwae145/bakery-shop.git (push)
```

---

## ⚠️ IMPORTANT: If Repository Doesn't Exist Yet

If you haven't created the repository on GitHub.com yet, do this:

1. Go to https://github.com/Youssefwae145/bakery-shop
2. Click **"Create repository"** button
3. Name it: `bakery-shop`
4. Make it **Public** (so collaborators can access)
5. Click **"Create repository"**

---

## ✅ Step 4: Push Code to GitHub (First Time)

Copy and paste this:
```powershell
git push -u origin main
```

Press **Enter**

**You may be asked to sign in:**
- Sign in with your GitHub account
- Or use a Personal Access Token

**After successful push, you should see:**
```
Enumerating objects: 52, done.
Delta compression using up to 8 threads
Compressing objects: 100% (45/45), done.
Writing objects: 100% (52/52)
...
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.
```

---

## ✅ Step 5: Verify on GitHub

Go to: https://github.com/Youssefwae145/bakery-shop

**You should see:**
- ✅ All files uploaded
- ✅ README.md, FRONTEND_CODE_EXAMPLES.md, BACKEND_CODE_EXAMPLES.md visible
- ✅ Code examples available for others to view

---

## 📋 For Future Changes (After Initial Push)

When you make changes and want to push:

```powershell
# 1. Go to project
cd "d:\Study\Zip project\bakry shop"

# 2. Check what changed
git status

# 3. Stage changes
git add .

# 4. Commit
git commit -m "Your message here"

# 5. Push to GitHub
git push
```

---

## 👥 To Invite Collaborators

1. Go to GitHub repository: https://github.com/Youssefwae145/bakery-shop
2. Click **"Settings"** tab
3. Click **"Collaborators"** in left menu
4. Click **"Add people"**
5. Enter their GitHub username or email
6. Select permission level and send invite

**They will receive an email invitation!**

---

## 📥 For Invited Collaborators (Clone Repository)

They should run:

```powershell
# 1. Choose location for project
cd d:\Study

# 2. Clone repository
git clone https://github.com/Youssefwae145/bakery-shop.git

# 3. Enter folder
cd bakery-shop

# 4. Install dependencies
npm install

# 5. Install backend dependencies
cd backend && npm install && cd ..

# 6. Install frontend dependencies
cd frontend && npm install && cd ..

# 7. Start the project
npm run run-all
```

---

## 🔄 Workflow for Collaborative Development

**Before starting work:**
```powershell
git pull
```

**After finishing work:**
```powershell
git add .
git commit -m "What you changed"
git push
```

**If conflict occurs:**
```powershell
# Don't panic! Just do:
git pull
# Fix conflicts in VS Code
git add .
git commit -m "Resolved merge conflicts"
git push
```

---

## 🆘 Troubleshooting

### Error: "Repository not found"
- Check repository exists on GitHub.com
- Verify URL is correct
- Make sure you have access

### Error: "Permission denied"
- You don't have access to repository
- Ask repository owner to add you as collaborator
- Or check your GitHub credentials

### Error: "failed to push some refs"
- Someone else pushed changes
- Run `git pull` first
- Then `git push`

---

## ✨ Commands Quick Reference

```powershell
# See current branch
git branch

# See commit history
git log --oneline

# See what changed
git diff

# Undo last commit (keep changes)
git reset HEAD~1

# See remote
git remote -v
```

---

**Start with Step 1 and follow in order! 🚀**
