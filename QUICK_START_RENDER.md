# 🚀 Quick Start: Deploy to Render

## ⚡ 5-Minute Deployment

### Step 1: Go to Render
Visit: https://dashboard.render.com/

### Step 2: Create Static Site
1. Click "New +" → "Static Site"
2. Connect GitHub: `Abhishek-2808/FinSight`
3. Configure:
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`

### Step 3: Add Environment Variables

Click "Advanced" and add these variables:

```
GEMINI_API_KEY=your_gemini_api_key
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_FIRESTORE_DATABASE_ID=your_database_id
VITE_RAPIDAPI_KEY=your_rapidapi_key (optional)
```

### Step 4: Deploy
Click "Create Static Site" and wait 2-5 minutes.

### Step 5: Configure Firebase
1. Go to Firebase Console → Authentication → Settings → Authorized domains
2. Add your Render domain: `your-app.onrender.com`

### Step 6: Test
Visit your Render URL and test all features!

---

## 📋 Environment Variables Checklist

Copy your values here before deployment:

- [ ] `GEMINI_API_KEY` = _______________
- [ ] `VITE_FIREBASE_PROJECT_ID` = _______________
- [ ] `VITE_FIREBASE_APP_ID` = _______________
- [ ] `VITE_FIREBASE_API_KEY` = _______________
- [ ] `VITE_FIREBASE_AUTH_DOMAIN` = _______________
- [ ] `VITE_FIREBASE_STORAGE_BUCKET` = _______________
- [ ] `VITE_FIREBASE_MESSAGING_SENDER_ID` = _______________
- [ ] `VITE_FIREBASE_FIRESTORE_DATABASE_ID` = _______________
- [ ] `VITE_RAPIDAPI_KEY` = _______________ (optional)

---

## 🔗 Quick Links

- **Render Dashboard:** https://dashboard.render.com/
- **Firebase Console:** https://console.firebase.google.com/
- **Google AI Studio:** https://aistudio.google.com/app/apikey
- **RapidAPI:** https://rapidapi.com/

---

## ❓ Need More Help?

See [RENDER_DEPLOYMENT.md](RENDER_DEPLOYMENT.md) for detailed instructions.
