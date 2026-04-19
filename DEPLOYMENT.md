# 🚀 Vercel Deployment Guide

This guide will help you deploy FinSight to Vercel.

## Prerequisites

- A Vercel account (sign up at [vercel.com](https://vercel.com))
- Your Firebase credentials
- Your Gemini API key

---

## 📋 Step-by-Step Deployment

### 1. Push Your Code to GitHub

Make sure all your latest changes are pushed:

```bash
git add .
git commit -m "feat: Configure for Vercel deployment"
git push
```

### 2. Import Project to Vercel

**Option A: Using Vercel Dashboard (Recommended)**

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click "Import Project"
3. Select your GitHub repository: `Abhishek-2808/FinSight`
4. Click "Import"

**Option B: Using Vercel CLI**

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel
```

### 3. Configure Environment Variables

In the Vercel dashboard, go to your project settings and add these environment variables:

#### Required Variables:

| Variable Name | Value | Where to Get It |
|--------------|-------|-----------------|
| `GEMINI_API_KEY` | Your Gemini API key | [Google AI Studio](https://aistudio.google.com/app/apikey) |
| `VITE_FIREBASE_PROJECT_ID` | Your Firebase project ID | Firebase Console > Project Settings |
| `VITE_FIREBASE_APP_ID` | Your Firebase app ID | Firebase Console > Project Settings |
| `VITE_FIREBASE_API_KEY` | Your Firebase API key | Firebase Console > Project Settings |
| `VITE_FIREBASE_AUTH_DOMAIN` | `your-project-id.firebaseapp.com` | Firebase Console > Project Settings |
| `VITE_FIREBASE_STORAGE_BUCKET` | `your-project-id.firebasestorage.app` | Firebase Console > Project Settings |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Your messaging sender ID | Firebase Console > Project Settings |
| `VITE_FIREBASE_FIRESTORE_DATABASE_ID` | Your Firestore database ID | Firebase Console > Firestore Database |

#### Optional Variables:

| Variable Name | Value | Where to Get It |
|--------------|-------|-----------------|
| `VITE_RAPIDAPI_KEY` | Your RapidAPI key | [RapidAPI](https://rapidapi.com/) |
| `VITE_FIREBASE_MEASUREMENT_ID` | Your measurement ID (optional) | Firebase Console > Project Settings |
| `APP_URL` | Your Vercel deployment URL | Will be provided after first deploy |

### 4. Add Environment Variables in Vercel

**Via Dashboard:**

1. Go to your project in Vercel
2. Click "Settings" tab
3. Click "Environment Variables" in the sidebar
4. Add each variable one by one:
   - Enter the variable name (e.g., `GEMINI_API_KEY`)
   - Enter the value
   - Select environments: Production, Preview, Development
   - Click "Save"

**Via CLI:**

```bash
# Add environment variables
vercel env add GEMINI_API_KEY
vercel env add VITE_FIREBASE_PROJECT_ID
vercel env add VITE_FIREBASE_APP_ID
# ... add all other variables
```

### 5. Configure Firebase for Vercel Domain

After your first deployment, Vercel will give you a URL like: `https://finsight-xyz.vercel.app`

**Update Firebase Authentication:**

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to "Authentication" > "Settings" > "Authorized domains"
4. Click "Add domain"
5. Add your Vercel domain: `finsight-xyz.vercel.app`
6. Click "Add"

### 6. Redeploy

After adding environment variables, trigger a new deployment:

**Via Dashboard:**
- Go to "Deployments" tab
- Click "Redeploy" on the latest deployment

**Via CLI:**
```bash
vercel --prod
```

---

## 🔍 Verify Deployment

1. Visit your Vercel URL
2. Test the following features:
   - ✅ Page loads correctly
   - ✅ Google Sign-In works
   - ✅ Upload balance sheet
   - ✅ AI analysis works
   - ✅ Data saves to Firestore
   - ✅ GST search (if configured)

---

## 🐛 Troubleshooting

### Issue: "Firebase: Error (auth/unauthorized-domain)"

**Solution:** Add your Vercel domain to Firebase authorized domains (see Step 5)

### Issue: "Firebase configuration error"

**Solution:** Double-check all `VITE_FIREBASE_*` environment variables in Vercel

### Issue: "Gemini API not working"

**Solution:** Verify `GEMINI_API_KEY` is set correctly in Vercel environment variables

### Issue: Build fails

**Solution:** Check build logs in Vercel dashboard. Common issues:
- Missing environment variables
- TypeScript errors
- Dependency issues

---

## 🔄 Continuous Deployment

Vercel automatically deploys when you push to GitHub:

- **Push to `main` branch** → Production deployment
- **Push to other branches** → Preview deployment
- **Pull requests** → Preview deployment with unique URL

---

## 📊 Monitoring

Monitor your deployment:

1. **Analytics:** Vercel Dashboard > Analytics
2. **Logs:** Vercel Dashboard > Deployments > View Function Logs
3. **Performance:** Vercel Dashboard > Speed Insights

---

## 🔒 Security Best Practices

1. ✅ Never commit `.env.local` or `firebase-applet-config.json`
2. ✅ Use Vercel environment variables for all secrets
3. ✅ Enable Firestore security rules
4. ✅ Restrict Firebase API keys to your domain
5. ✅ Regularly rotate API keys

---

## 📝 Custom Domain (Optional)

To use a custom domain:

1. Go to Vercel Dashboard > Settings > Domains
2. Click "Add"
3. Enter your domain name
4. Follow DNS configuration instructions
5. Add custom domain to Firebase authorized domains

---

## 🎉 You're Done!

Your FinSight app is now live on Vercel! 

**Next Steps:**
- Share your deployment URL
- Monitor usage and performance
- Set up custom domain (optional)
- Enable analytics

---

## 📞 Need Help?

- [Vercel Documentation](https://vercel.com/docs)
- [Firebase Documentation](https://firebase.google.com/docs)
- [GitHub Issues](https://github.com/Abhishek-2808/FinSight/issues)
