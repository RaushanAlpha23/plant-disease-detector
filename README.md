# 🍃 Plant Disease Detector - Full Stack App

## ⚠️ WHERE TO PUT YOUR .h5 FILE

```
plant-app/
└── backend/
    └── models/
        └── efficientnet_finetuned.h5  ← PUT YOUR MODEL HERE!
```

**Steps:**
1. Extract the zip
2. Go to `plant-app/backend/models/`
3. Copy your downloaded `.h5` file there
4. Rename it to `efficientnet_finetuned.h5`

---

## 🚀 Quick Start

### Backend (Terminal 1):
```bash
cd backend
pip install -r requirements.txt
python main.py
```

Runs on: http://localhost:8000

### Frontend (Terminal 2):
```bash
cd frontend
npm install
npm run dev
```

Runs on: http://localhost:3000

---

## 🤖 The Two Models

### Model 1: Baseline
- ImageNet pretrained only
- Demo predictions (random)
- Shows baseline performance

### Model 2: Fine-tuned (YOUR MODEL!)
- YOUR trained model from Colab
- Real predictions
- ~95% accuracy

---

## ✨ Features

### Detector Page:
- ✅ Upload images (drag & drop)
- ✅ Model selector (baseline vs fine-tuned)
- ✅ Live predictions
- ✅ Confidence bars
- ✅ Top 5 predictions chart
- ✅ Treatment recommendations
- ✅ 👍👎 Feedback buttons

### Dashboard:
- ✅ Total statistics cards
- ✅ Plant distribution (pie chart)
- ✅ Model usage (bar chart)
- ✅ Satisfaction ratings
- ✅ Recent predictions feed

### UI:
- ✅ Beautiful gradient backgrounds
- ✅ Smooth animations (Framer Motion)
- ✅ Interactive charts (Recharts)
- ✅ Responsive design
- ✅ Modern aesthetics

---

## 📁 File Structure

```
plant-app/
├── backend/
│   ├── models/
│   │   └── efficientnet_finetuned.h5  ← YOUR MODEL!
│   ├── main.py                         ← FastAPI
│   ├── requirements.txt
│   ├── history.json                    ← Auto-created
│   └── feedback.json                   ← Auto-created
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.jsx
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── DetectorPage.jsx
│   │   │   └── DashboardPage.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## 🎨 Tech Stack

**Backend:**
- FastAPI
- TensorFlow
- EfficientNetB0

**Frontend:**
- React 18
- Vite
- Framer Motion (animations)
- Recharts (charts)
- Lucide React (icons)
- Axios (HTTP)

---

## 🐛 Troubleshooting

### "Model file not found"
**Fix:** Check file is in `backend/models/efficientnet_finetuned.h5`

### Backend won't start
**Fix:**
```bash
pip install -r requirements.txt
```

### Frontend won't connect
**Fix:** Make sure backend is running on port 8000

### Slow model loading
**Fix:** First run downloads ImageNet weights (~2 min), then fast

---

## 📊 API Endpoints

- `POST /api/predict` - Predict disease
- `POST /api/feedback` - Submit satisfaction
- `GET /api/stats` - Get analytics
- `GET /docs` - Interactive API docs

---

## ✅ Success Checklist

- [ ] Extract zip
- [ ] Put .h5 file in `backend/models/`
- [ ] Install backend dependencies
- [ ] Run backend (port 8000)
- [ ] Install frontend dependencies
- [ ] Run frontend (port 3000)
- [ ] Upload an image
- [ ] See your model in action!

---

## 🎉 You're Ready!

Your fine-tuned model will make REAL predictions! 🌿

**Version:** 1.0.0
**Author:** Your Name
