# 🚀 React Frontend Setup

## Step 1 — Create Vite React App

Open a NEW terminal (keep backend running in the other one):

```bash
cd ~/Desktop/projectfiles/PIXEL-X
npm create vite@latest frontend-react -- --template react
cd frontend-react
npm install
```

## Step 2 — Replace App.jsx

Copy the `App.jsx` file I gave you into:
```
frontend-react/src/App.jsx
```
(Replace the existing one)

## Step 3 — Clean up default files

Delete or empty these files (they'll conflict):
```bash
rm src/App.css
rm src/index.css
```

Then open `src/main.jsx` and remove the index.css import line:
```jsx
// DELETE this line:
import './index.css'
```

## Step 4 — Run the frontend

```bash
npm run dev
```

Open: http://localhost:5173

---

## ✅ What you'll see:
- 🏛️ Beautiful india.gov.in style landing page
- 4-step booking flow with progress bar
- Live slot schedule
- Queue token ticket
- Admin dashboard with table

Both terminals should be running:
- Backend: http://localhost:5000
- Frontend: http://localhost:5173
