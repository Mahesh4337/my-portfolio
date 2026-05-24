# 🚀 My Portfolio Website

A modern, full-stack portfolio website built with HTML/CSS/JS (frontend) and Node.js + Express + MongoDB (backend).

---

## 📁 Project Structure

```
portfolio/
│
├── index.html              ← Main webpage
├── css/
│   └── style.css           ← All styles
├── js/
│   └── main.js             ← All JavaScript
├── images/                 ← Add your photo here
│   └── (your-photo.jpg)
├── resume.pdf              ← Your resume
│
└── backend/                ← Node.js server
    ├── server.js           ← Main server file
    ├── package.json        ← Dependencies list
    ├── .env.example        ← Environment vars template
    ├── models/
    │   ├── Contact.js      ← MongoDB contact schema
    │   └── Project.js      ← MongoDB project schema
    └── routes/
        ├── contact.js      ← Contact form API
        └── projects.js     ← Projects API
```

---

## ✅ STEP 1: Install Required Software

Before we start, install these on your computer:

### 1. Install Node.js
- Go to: https://nodejs.org
- Download the **LTS version** (green button)
- Install it (click Next → Next → Finish)
- **Verify**: Open terminal → type `node --version` → should show v18.x.x or higher

### 2. Install Git
- Go to: https://git-scm.com
- Download and install for your OS
- **Verify**: Open terminal → type `git --version`

### 3. Install VS Code (code editor)
- Go to: https://code.visualstudio.com
- Download and install
- Install these extensions: "Live Server", "Prettier"

---

## ✅ STEP 2: Set Up the Project Folder

Open your terminal (Command Prompt on Windows, Terminal on Mac):

```bash
# Navigate to Desktop (or wherever you want the project)
cd Desktop

# Create the project folder
mkdir my-portfolio
cd my-portfolio

# Copy all the files from this download into this folder
# (or drag and drop in your file explorer)
```

---

## ✅ STEP 3: Set Up the Backend

```bash
# Navigate into the backend folder
cd backend

# Install all required packages (reads from package.json)
npm install

# This creates a node_modules/ folder — don't worry about it
# You should see: "added 150+ packages" — that's correct!
```

---

## ✅ STEP 4: Set Up MongoDB (Free Cloud Database)

MongoDB Atlas gives you a FREE cloud database. Follow these steps:

1. Go to https://mongodb.com/atlas and click **"Try Free"**
2. Create a free account
3. Click **"Build a Database"** → Choose **FREE (M0)** → Select a region near India → Click **"Create"**
4. **Create a database user**:
   - Username: `portfoliouser`
   - Password: Create a strong password (save it!)
   - Click "Create User"
5. **Set up network access**:
   - Click "Add IP Address" → "Allow Access from Anywhere" → Confirm
6. **Get your connection string**:
   - Click "Connect" → "Drivers"
   - Copy the connection string (looks like: `mongodb+srv://...`)

---

## ✅ STEP 5: Create Your .env File

In the `backend/` folder:

```bash
# Copy the example file
cp .env.example .env

# Open .env in VS Code and fill in your values:
# - Replace the MONGO_URI with your Atlas connection string
# - Replace <password> with your actual password
```

Your `.env` file should look like:
```
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb+srv://portfoliouser:YOUR_PASSWORD@cluster0.abc123.mongodb.net/portfolio?retryWrites=true&w=majority
FRONTEND_URL=http://localhost:5500
JWT_SECRET=any_long_random_string_here
```

---

## ✅ STEP 6: Run the Backend Server

```bash
# Make sure you're in the backend/ folder
cd backend

# Run in development mode (auto-restarts when you edit files)
npm run dev

# You should see:
# ✅ MongoDB Connected: cluster0.xxxxx.mongodb.net
# 🚀 Server running in development mode
# 📡 Listening on: http://localhost:5000
```

Test it: Open browser → go to http://localhost:5000  
You should see: `{"success":true,"message":"🚀 Portfolio API is running!"}`

---

## ✅ STEP 7: Open the Frontend

In VS Code:
1. Right-click `index.html` → "Open with Live Server"
2. Your portfolio opens in the browser at http://localhost:5500

---

## ✅ STEP 8: Personalize Your Portfolio

Open these files and replace placeholder content:

**index.html:**
- Replace `"Your Name"` with your actual name
- Replace `"YN"` with your initials
- Update the About section text
- Update contact email and location
- Update GitHub/LinkedIn/Twitter URLs
- Update project titles, descriptions, and links

**js/main.js:**
- Update `API_URL` when you deploy the backend (line ~140)

**Add your photo:**
- Put your photo in the `images/` folder as `photo.jpg`
- In index.html, find `<div class="img-initials">YN</div>`
- Replace the whole `about-img-placeholder` div with:
  ```html
  <img src="images/photo.jpg" alt="Your Name" style="width:100%; height:100%; object-fit:cover;" />
  ```

**Add your resume:**
- Put your resume PDF in the main folder as `resume.pdf`

---

## ✅ STEP 9: Push to GitHub

### Set up Git for the first time:
```bash
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
```

### Create GitHub repository:
1. Go to https://github.com → Sign in (or sign up free)
2. Click the "+" button → "New repository"
3. Name it: `my-portfolio`
4. Keep it Public
5. Click "Create repository"
6. Copy the repository URL (looks like: `https://github.com/yourusername/my-portfolio.git`)

### Push your code:
```bash
# In your main project folder (not backend/)
cd Desktop/my-portfolio

# Initialize git
git init

# Create .gitignore (IMPORTANT: prevents uploading sensitive files)
echo "node_modules/
backend/.env
*.log
.DS_Store" > .gitignore

# Add all files
git add .

# Commit (a "save point" with a message)
git commit -m "Initial portfolio commit 🚀"

# Connect to GitHub
git remote add origin https://github.com/yourusername/my-portfolio.git

# Push to GitHub
git branch -M main
git push -u origin main

# Enter your GitHub username and password when asked
```

✅ Your code is now on GitHub!

---

## ✅ STEP 10: Deploy Frontend to Vercel (Free Hosting)

1. Go to https://vercel.com → Sign up with GitHub
2. Click "New Project"
3. Select your `my-portfolio` repository
4. Set:
   - **Framework Preset**: Other (not a framework)
   - **Root Directory**: `./` (the main folder, not backend)
   - **Build Command**: (leave empty)
   - **Output Directory**: `./`
5. Click "Deploy"
6. Wait ~1 minute
7. Get your live URL: `https://my-portfolio-xxx.vercel.app` 🎉

---

## ✅ STEP 11: Deploy Backend to Render (Free Hosting)

1. Go to https://render.com → Sign up with GitHub
2. Click "New" → "Web Service"
3. Connect your GitHub repository
4. Set:
   - **Name**: `portfolio-api`
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add environment variables (click "Environment"):
   - `NODE_ENV` = `production`
   - `MONGO_URI` = (your full Atlas connection string)
   - `FRONTEND_URL` = (your Vercel URL from Step 10)
   - `JWT_SECRET` = (any random long string)
6. Click "Create Web Service"
7. Wait 2-3 minutes for it to build
8. Get your backend URL: `https://portfolio-api-xxx.onrender.com` 🎉

---

## ✅ STEP 12: Connect Frontend to Deployed Backend

In `js/main.js`, update line ~140:
```javascript
// Change this:
const API_URL = 'http://localhost:5000/api/contact';

// To this (your Render URL):
const API_URL = 'https://your-portfolio-api.onrender.com/api/contact';
```

Then push the update to GitHub:
```bash
git add .
git commit -m "Update API URL to production backend"
git push
```

Vercel will automatically redeploy! ✅

---

## 🔄 How to Update Your Portfolio Later

```bash
# Make your changes in VS Code
# Then in terminal:

git add .
git commit -m "Add new project / Update skills / etc."
git push
```

Vercel auto-deploys within 1 minute! ✅

---

## 🔧 Troubleshooting Common Errors

| Error | Solution |
|-------|----------|
| `npm: command not found` | Install Node.js from nodejs.org |
| `MongoDB connection failed` | Check MONGO_URI in .env, check Atlas network access |
| `CORS error in browser` | Update FRONTEND_URL in .env and on Render |
| `Cannot find module` | Run `npm install` again |
| `Port 5000 already in use` | Change PORT=5001 in .env |
| Form shows "Cannot connect" | Backend is not running; run `npm run dev` |

---

## 📚 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js + Express.js |
| Database | MongoDB Atlas + Mongoose |
| Frontend Hosting | Vercel (free) |
| Backend Hosting | Render (free) |
| Version Control | Git + GitHub |

---

## 🌟 Features

- ✅ Dark/Light mode with localStorage persistence
- ✅ Custom animated cursor
- ✅ Smooth scroll reveal animations
- ✅ Animated skill bars
- ✅ Project filter by category
- ✅ Animated number counters
- ✅ Contact form → MongoDB integration
- ✅ Mobile responsive design
- ✅ Rate limiting (spam protection)
- ✅ Security headers (Helmet.js)
- ✅ SEO meta tags

---

Made with ❤️ | Your Name | 2025
