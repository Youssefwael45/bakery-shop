# 👥 Friend Setup Guide - Connect to Bakery Shop with VS Code

This guide explains step by step how your friend can clone, setup, and run this project on their own computer using **VS Code**.

---

## ✅ Prerequisites (Must Install First)

Before starting, your friend needs these installed on their computer:

1. **VS Code** → Download: https://code.visualstudio.com/
2. **Node.js** (v16 or higher) → Download: https://nodejs.org/ (LTS version)
3. **Git** → Download: https://git-scm.com/downloads
4. **MySQL** or **XAMPP** → Download XAMPP: https://www.apachefriends.org/

To check if they are installed, open PowerShell or CMD and run:

```powershell
node -v
npm -v
git --version
mysql --version
```

If any command shows "not found", install that program first.

---

## 📥 Step 1: Clone the Repository (Download the Code)

### Open VS Code

1. Open VS Code
2. Click **Terminal** → **New Terminal** (or press `` Ctrl + ` ``)
3. A terminal will open at the bottom

### Run the clone command

In the VS Code terminal, run:

```powershell
cd C:\Users\YOURNAME\Desktop
git clone https://github.com/Youssefwae145/bakery-shop.git
```

> Replace `YOURNAME` with their actual Windows username.

**What this does:**
- Downloads the entire project from GitHub
- Creates a new folder called `bakery-shop` on the Desktop

### Open the project in VS Code

After cloning, open the project:

```powershell
cd bakery-shop
code .
```

Or in VS Code: **File** → **Open Folder** → Select `bakery-shop`

---

## 🗄️ Step 2: Setup the Database

### Option A: Using XAMPP (Easiest)

1. Open **XAMPP Control Panel**
2. Start **Apache** and **MySQL**
3. Click **Admin** next to MySQL (opens phpMyAdmin in browser)
4. In phpMyAdmin:
   - Click **New** to create a database
   - Name it: `bakery shop`
   - Click **Create**
   - Click the `bakery shop` database
   - Click **Import** tab
   - Click **Choose File**
   - Select the file: `bakery_shop (5).sql` from the project folder
   - Click **Go** at the bottom

### Option B: Using MySQL Command Line

Open Command Prompt or PowerShell and run:

```powershell
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS \`bakery shop\`;"
mysql -u root -p "bakery shop" < "bakery_shop (5).sql"
```

> If the password is empty, just press Enter when asked.  
> If MySQL password is set, type it when prompted.

### Verify the database

In phpMyAdmin or MySQL, check that these tables exist:
- `users`
- `products`
- `orders`
- `order_products` ← This is important for M:M
- `payments`
- `delivery`
- `reviews`

If `order_products` is missing, run this SQL:

```sql
CREATE TABLE IF NOT EXISTS order_products (
  id INT(11) NOT NULL AUTO_INCREMENT,
  order_id INT(11) NOT NULL,
  product_id INT(11) NOT NULL,
  quantity INT(11) NOT NULL DEFAULT 1,
  PRIMARY KEY (id),
  KEY fk_order_products_order (order_id),
  KEY fk_order_products_product (product_id),
  CONSTRAINT fk_order_products_order FOREIGN KEY (order_id) REFERENCES orders (id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_order_products_product FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
```

---

## ⚙️ Step 3: Configure Backend Environment

In VS Code:

1. Open the file: `backend/.env.example`
2. Create a new file in the same folder: `backend/.env`
3. Copy this inside `backend/.env`:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=bakery shop
CORS_ORIGINS=http://localhost:3000
```

> **Important:** If their MySQL has a password, put it in `DB_PASSWORD`.  
> If using XAMPP default, the password is usually empty.

---

## 📦 Step 4: Install Dependencies

In VS Code terminal, run these commands one by one:

### 1. Install root dependencies

```powershell
cd "C:\Users\YOURNAME\Desktop\bakery-shop"
npm install
```

### 2. Install backend dependencies

```powershell
cd backend
npm install
cd ..
```

### 3. Install frontend dependencies

```powershell
cd frontend
npm install
cd ..
```

---

## 🚀 Step 5: Run the Project

### Option A: Run Both Together (Recommended)

In the project root:

```powershell
cd "C:\Users\YOURNAME\Desktop\bakery-shop"
npm start
```

This starts:
- Backend at: http://localhost:5000
- Frontend at: http://localhost:3000

### Option B: Run Separately (For Debugging)

**Terminal 1 - Backend:**
```powershell
cd "C:\Users\YOURNAME\Desktop\bakery-shop\backend"
npm start
```

**Terminal 2 - Frontend:**
```powershell
cd "C:\Users\YOURNAME\Desktop\bakery-shop\frontend"
npm start
```

---

## 🌐 Step 6: Open in Browser

After both servers are running:

1. Open browser (Chrome, Edge, Firefox)
2. Go to: http://localhost:3000
3. Login page should appear

**Test login credentials from the database:**
- Email: `andrewwww@test.com` | Password: `123123` | Role: admin
- Email: `mohamed@gmail.com` | Password: `123456` | Role: user

> Your friend can also check the `users` table in phpMyAdmin to see all accounts.

---

## 🔧 Step 7: VS Code Extensions (Recommended)

Ask your friend to install these VS Code extensions for easier development:

1. **ES7+ React/Redux/React-Native snippets** - React code snippets
2. **Auto Rename Tag** - Auto rename matching HTML/JSX tags
3. **Prettier - Code: formatter** - Auto format code
4. **Bracket Pair Colorizer** - Color matching brackets
5. **MySQL** - Database viewer (optional)

To install: Click the **Extensions** icon (left sidebar) → Search name → Click **Install**

---

## 🐛 Troubleshooting

### "Cannot find module 'mysql2'"
```powershell
cd backend
npm install
cd ..
```

### "Database connection error"
- Check XAMPP MySQL is running
- Check `backend/.env` has correct password
- Check database `bakery shop` exists in phpMyAdmin

### "Port 5000 already in use"
- Close other Node.js apps
- Or change `PORT` in `backend/.env` to `5001`

### "Port 3000 already in use"
- React will automatically ask to use port 3001
- Press `Y` and Enter

### Frontend shows blank page
- Check browser console (F12 → Console tab)
- Make sure backend is running first
- Check `frontend/.env.development` has: `REACT_APP_API_URL=http://localhost:5000/api`

### Git clone fails
```powershell
# Check git is installed
git --version

# If not installed, download from: https://git-scm.com/downloads
```

---

## 📋 Quick Checklist for Your Friend

```
✅ Install VS Code, Node.js, Git, XAMPP
✅ Clone repository from GitHub
✅ Open project in VS Code
✅ Create database in phpMyAdmin
✅ Import bakery_shop (5).sql
✅ Create backend/.env file
✅ Run npm install (root, backend, frontend)
✅ Run npm start
✅ Open http://localhost:3000 in browser
✅ Login and test
```

---

## 🎯 How to Start Working Together

### After setup, your friend's daily workflow:

**Before coding:**
```powershell
git pull
```

**After coding:**
```powershell
git add .
git commit -m "What changed"
git push
```

**If you both edit the same file:**
```powershell
git pull
# Fix conflicts in VS Code (conflicted files show red)
git add .
git commit -m "Resolved conflicts"
git push
```

---

## 📞 If Something Goes Wrong

1. Check VS Code terminal for error messages
2. Check browser console (F12)
3. Check backend is running (visit http://localhost:5000)
4. Check database in phpMyAdmin
5. Compare `backend/.env` settings with their MySQL setup

---

**Done! Your friend should now have the project running on their computer. 🎉**
