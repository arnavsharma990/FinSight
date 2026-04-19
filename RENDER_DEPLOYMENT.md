# 🚀 Render Deployment Guide

This guide will help you deploy FinSight to Render.

## Prerequisites

- A Render account (sign up at [render.com](https://render.com))
- Your Firebase credentials
- Your Gemini API key
- GitHub repository connected

---

## 📋 Step-by-Step Deployment

### 1. Push Your Code to GitHub

Make sure all your latest changes are pushed:

```bash
git add .
git commit -m "feat: Configure for Render deployment"
git push
```

### 2. Create New Static Site on Render

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click "New +" button
3. Select "Static Site"
4. Connect your GitHub repository: `Abhishek-2808/FinSight`
5. Configure the following:

**Basic Settings:**
- **Name:** `finsight` (or your preferred name)
- **Branch:** `main`
- **Root Directory:** (leave empty)
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`

6. Click "Advanced" to add environment variables

### 3. Configure Environment Variables

Add these environment variables in the "Environment Variables" section:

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
| `APP_URL` | Your Render deployment URL | Will be provided after first deploy |

**How to Add Variables:**

1. Click "Advanced" during setup (or go to Environment tab later)
2. Click "Add Environment Variable"
3. Enter key and value
4. Repeat for all variables

### 4. Deploy

1. Click "Create Static Site"
2. Render will start building your app
3. Wait for the build to complete (usually 2-5 minutes)
4. You'll get a URL like: `https://finsight.onrender.com`

### 5. Configure Firebase for Render Domain

After your first deployment, update Firebase:

**Update Firebase Authentication:**

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to "Authentication" > "Settings" > "Authorized domains"
4. Click "Add domain"
5. Add your Render domain: `finsight.onrender.com`
6. Click "Add"

**Update Firestore Security Rules (if needed):**

Your `firestore.rules` file should already have proper rules, but verify:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /analyses/{analysisId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null;
    }
  }
}
```

### 6. Update APP_URL Environment Variable

1. Go to Render Dashboard > Your Site > Environment
2. Find `APP_URL` variable
3. Update it with your actual Render URL: `https://finsight.onrender.com`
4. Save changes
5. Render will automatically redeploy

---

## 🔍 Verify Deployment

Visit your Render URL and test:

1. ✅ Page loads correctly
2. ✅ Google Sign-In works
3. ✅ Upload balance sheet (Excel/CSV)
4. ✅ AI analysis generates results
5. ✅ Data saves to Firestore
6. ✅ Profile page shows saved analyses
7. ✅ GST search works (if configured)

---

## 🐛 Troubleshooting

### Issue: "Firebase: Error (auth/unauthorized-domain)"

**Solution:** Add your Render domain to Firebase authorized domains (see Step 5)

### Issue: "Firebase configuration error"

**Solution:** 
- Check all `VITE_FIREBASE_*` environment variables in Render
- Make sure there are no typos
- Verify values match your Firebase Console

### Issue: "Gemini API not working"

**Solution:** 
- Verify `GEMINI_API_KEY` is set correctly
- Check if the key is valid in Google AI Studio
- Look at browser console for error messages

### Issue: Build fails

**Solution:** Check build logs in Render dashboard:
1. Go to your site dashboard
2. Click on the failed deployment
3. View logs to see the error
4. Common issues:
   - Missing dependencies
   - TypeScript errors
   - Environment variable issues

### Issue: "Cannot read properties of undefined"

**Solution:** 
- Ensure all Firebase environment variables are set
- Check browser console for which variable is missing
- Verify variable names start with `VITE_` prefix

### Issue: Blank page after deployment

**Solution:**
1. Check browser console for errors
2. Verify `dist` folder is being published
3. Check that routes are configured correctly in `render.yaml`

---

## 🔄 Continuous Deployment

Render automatically deploys when you push to GitHub:

- **Push to `main` branch** → Automatic deployment
- **Pull requests** → Preview deployments (if enabled)
- **Manual deploy** → Click "Manual Deploy" in dashboard

**To trigger manual deployment:**
1. Go to Render Dashboard
2. Select your site
3. Click "Manual Deploy" > "Deploy latest commit"

---

## 📊 Monitoring

Monitor your deployment:

1. **Logs:** Render Dashboard > Logs tab
2. **Metrics:** Render Dashboard > Metrics tab
3. **Build History:** Render Dashboard > Events tab

---

## 🔒 Security Best Practices

1. ✅ Never commit `.env.local` or `firebase-applet-config.json`
2. ✅ Use Render environment variables for all secrets
3. ✅ Enable Firestore security rules
4. ✅ Restrict Firebase API keys to your domain
5. ✅ Regularly rotate API keys
6. ✅ Use HTTPS only (Render provides this by default)

---

## 📝 Custom Domain (Optional)

To use a custom domain:

1. Go to Render Dashboard > Settings > Custom Domains
2. Click "Add Custom Domain"
3. Enter your domain name (e.g., `finsight.yourdomain.com`)
4. Follow DNS configuration instructions:
   - Add CNAME record pointing to your Render URL
5. Wait for DNS propagation (can take up to 48 hours)
6. Add custom domain to Firebase authorized domains

**Example DNS Configuration:**
```
Type: CNAME
Name: finsight (or @)
Value: finsight.onrender.com
```

---

## 💰 Pricing

Render offers:
- **Free Tier:** Perfect for testing and small projects
  - 100 GB bandwidth/month
  - Automatic SSL
  - Continuous deployment
- **Paid Plans:** For production apps with higher traffic

---

## ⚡ Performance Tips

1. **Enable CDN:** Render automatically uses CDN for static sites
2. **Optimize Images:** Compress images before uploading
3. **Code Splitting:** Vite handles this automatically
4. **Caching:** Render sets appropriate cache headers

---

## 🔧 Advanced Configuration

### Custom Build Command

If you need a custom build process, update `render.yaml`:

```yaml
buildCommand: npm ci && npm run build
```

### Custom Headers

Already configured in `render.yaml` for security:
- X-Frame-Options
- X-Content-Type-Options
- Referrer-Policy

### Environment-Specific Builds

Render automatically sets `NODE_ENV=production` during builds.

---

## 📱 Mobile Testing

Test your deployed app on mobile:
1. Open your Render URL on mobile browser
2. Test responsive design
3. Test touch interactions
4. Test file upload on mobile

---

## 🎉 You're Done!

Your FinSight app is now live on Render! 

**Your Deployment URL:** `https://finsight.onrender.com` (or your custom domain)

**Next Steps:**
- Share your deployment URL
- Monitor usage and performance
- Set up custom domain (optional)
- Enable pull request previews

---

## 📞 Need Help?

- [Render Documentation](https://render.com/docs)
- [Render Community](https://community.render.com/)
- [Firebase Documentation](https://firebase.google.com/docs)
- [GitHub Issues](https://github.com/Abhishek-2808/FinSight/issues)

---

## 🆘 Quick Reference

**Render Dashboard:** https://dashboard.render.com/
**Firebase Console:** https://console.firebase.google.com/
**Google AI Studio:** https://aistudio.google.com/

**Common Commands:**
```bash
# Test build locally
npm run build
npm run preview

# Check for errors
npm run lint

# Push changes
git add .
git commit -m "your message"
git push
```
