# 🔧 Render Deployment Troubleshooting

## Error: "An API Key must be set when running in a browser"

This error means Firebase environment variables are not configured in Render.

### ✅ Solution:

You need to add ALL environment variables in Render Dashboard.

### Step-by-Step Fix:

1. **Go to Render Dashboard**
   - Visit: https://dashboard.render.com/
   - Select your `finsight` site

2. **Go to Environment Tab**
   - Click "Environment" in the left sidebar

3. **Add ALL These Variables:**

Click "Add Environment Variable" for each one:

```
Key: VITE_FIREBASE_PROJECT_ID
Value: your-actual-project-id

Key: VITE_FIREBASE_APP_ID
Value: your-actual-app-id

Key: VITE_FIREBASE_API_KEY
Value: your-actual-firebase-api-key

Key: VITE_FIREBASE_AUTH_DOMAIN
Value: your-project-id.firebaseapp.com

Key: VITE_FIREBASE_STORAGE_BUCKET
Value: your-project-id.firebasestorage.app

Key: VITE_FIREBASE_MESSAGING_SENDER_ID
Value: your-actual-sender-id

Key: VITE_FIREBASE_FIRESTORE_DATABASE_ID
Value: your-actual-database-id

Key: GEMINI_API_KEY
Value: your-gemini-api-key

Key: VITE_RAPIDAPI_KEY (optional)
Value: your-rapidapi-key
```

4. **Save Changes**
   - Render will automatically redeploy

5. **Wait for Deployment**
   - Watch the deployment progress (2-5 minutes)

6. **Test Your Site**
   - Visit your Render URL
   - Check browser console for errors

---

## 📋 How to Get Your Firebase Values

### Method 1: From Firebase Console

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Click the gear icon ⚙️ → "Project settings"
4. Scroll down to "Your apps" section
5. Find your web app
6. Copy each value:
   - `projectId` → `VITE_FIREBASE_PROJECT_ID`
   - `appId` → `VITE_FIREBASE_APP_ID`
   - `apiKey` → `VITE_FIREBASE_API_KEY`
   - `authDomain` → `VITE_FIREBASE_AUTH_DOMAIN`
   - `storageBucket` → `VITE_FIREBASE_STORAGE_BUCKET`
   - `messagingSenderId` → `VITE_FIREBASE_MESSAGING_SENDER_ID`

7. For Firestore Database ID:
   - Go to "Firestore Database" in Firebase Console
   - Look at the URL or database name
   - Copy the database ID

### Method 2: From Your Local .env.local File

If you have the project running locally:

1. Open `.env.local` in your project
2. Copy all the values
3. Paste them into Render environment variables

**Example .env.local:**
```env
VITE_FIREBASE_PROJECT_ID="my-project-123"
VITE_FIREBASE_APP_ID="1:123456:web:abc123"
VITE_FIREBASE_API_KEY="AIzaSyABC123..."
VITE_FIREBASE_AUTH_DOMAIN="my-project-123.firebaseapp.com"
VITE_FIREBASE_STORAGE_BUCKET="my-project-123.firebasestorage.app"
VITE_FIREBASE_MESSAGING_SENDER_ID="123456789"
VITE_FIREBASE_FIRESTORE_DATABASE_ID="my-database-id"
GEMINI_API_KEY="AIzaSyDEF456..."
```

---

## 🔍 Verify Environment Variables in Render

### Check if Variables are Set:

1. Go to Render Dashboard → Your Site → Environment
2. You should see all variables listed
3. Values should show as "••••••" (hidden for security)

### Common Mistakes:

❌ **Wrong:** `FIREBASE_API_KEY` (missing VITE_ prefix)  
✅ **Correct:** `VITE_FIREBASE_API_KEY`

❌ **Wrong:** Variable name has typo  
✅ **Correct:** Exact spelling as shown above

❌ **Wrong:** Value has quotes like `"my-value"`  
✅ **Correct:** Just the value: `my-value`

---

## 🔄 Force Redeploy

If you added variables but still see errors:

1. Go to Render Dashboard
2. Click "Manual Deploy" dropdown
3. Select "Clear build cache & deploy"
4. Wait for new deployment

---

## 🧪 Test Locally First

Before deploying, test that your environment variables work locally:

```bash
# Make sure .env.local has all variables
npm run build
npm run preview
```

If it works locally, the same variables should work on Render.

---

## 📸 Screenshot Guide

### Where to Add Variables in Render:

1. **Dashboard → Your Site**
2. **Click "Environment" tab**
3. **Click "Add Environment Variable"**
4. **Enter Key and Value**
5. **Click "Save Changes"**

---

## ⚠️ Important Notes

1. **VITE_ Prefix Required:** All Firebase variables MUST start with `VITE_` to be accessible in the browser
2. **No Quotes:** Don't add quotes around values in Render
3. **Case Sensitive:** Variable names are case-sensitive
4. **Auto Redeploy:** Render automatically redeploys when you save environment variables

---

## 🆘 Still Not Working?

### Check Build Logs:

1. Go to Render Dashboard → Your Site
2. Click on the latest deployment
3. View the build logs
4. Look for errors related to environment variables

### Check Browser Console:

1. Open your deployed site
2. Press F12 to open DevTools
3. Go to Console tab
4. Look for specific error messages
5. Check if `import.meta.env.VITE_FIREBASE_API_KEY` is undefined

### Debug Environment Variables:

Add this temporarily to `src/firebase.ts` to debug:

```typescript
console.log('Firebase Config:', {
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY ? '✓ Set' : '✗ Missing',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  firestoreDatabaseId: import.meta.env.VITE_FIREBASE_FIRESTORE_DATABASE_ID,
});
```

This will show which variables are missing.

---

## 📞 Need More Help?

- [Render Environment Variables Docs](https://render.com/docs/environment-variables)
- [Vite Environment Variables Docs](https://vitejs.dev/guide/env-and-mode.html)
- [Firebase Setup Guide](https://firebase.google.com/docs/web/setup)

---

## ✅ Checklist

Before asking for help, verify:

- [ ] All environment variables are added in Render
- [ ] Variable names start with `VITE_` (except GEMINI_API_KEY)
- [ ] No typos in variable names
- [ ] Values are correct (copied from Firebase Console)
- [ ] Render has redeployed after adding variables
- [ ] Browser cache is cleared
- [ ] Checked browser console for specific errors
