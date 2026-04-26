# 🤖 Gemini API Guide

## Understanding Gemini API Quotas

### Free Tier Limits (as of 2024)

| Model | Requests/Day | Requests/Minute | Best For |
|-------|--------------|-----------------|----------|
| **Gemini 1.5 Flash** | 1,500 | 15 | Most use cases (Recommended) |
| **Gemini 1.5 Pro** | 50 | 2 | Complex analysis only |
| **Gemini 2.0 Flash** | Varies | Varies | Experimental features |

### What This App Uses:

- **Balance Sheet Analysis:** Gemini 1.5 Flash
- **Chat/Questions:** Gemini 1.5 Flash  
- **GST Search:** Gemini 1.5 Flash

---

## 🚨 Error: "Quota Exceeded"

### What It Means:
You've hit your daily or per-minute limit for API requests.

### Solutions:

#### **Option 1: Wait (Simplest)**
- Daily quota resets at midnight Pacific Time
- Per-minute quota resets after 60 seconds
- Check your usage: https://ai.dev/rate-limit

#### **Option 2: Get a New API Key**
1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Create a new API key
3. Update in Render environment variables:
   - Go to Render Dashboard → Environment
   - Update `GEMINI_API_KEY` with new key
   - Save (auto-redeploys)

#### **Option 3: Upgrade to Paid Plan**
- Go to [Google Cloud Console](https://console.cloud.google.com/)
- Enable billing for your project
- Get much higher limits:
  - Gemini 1.5 Flash: 2,000 requests/minute
  - Gemini 1.5 Pro: 1,000 requests/minute

#### **Option 4: Use Multiple API Keys (Advanced)**
Create multiple API keys and rotate them in your app.

---

## 📊 Monitor Your Usage

### Check Current Usage:
1. Visit: https://ai.dev/rate-limit
2. Enter your API key
3. See remaining quota

### Check in Google AI Studio:
1. Go to [Google AI Studio](https://aistudio.google.com/)
2. Click on your API key
3. View usage statistics

---

## 💡 Tips to Reduce API Usage

### 1. Cache Results
Save analysis results in Firestore (already implemented in this app)

### 2. Batch Requests
Process multiple items in one request when possible

### 3. Use Flash Model
Gemini 1.5 Flash has 30x more requests than Pro

### 4. Optimize Prompts
Shorter prompts = fewer tokens = lower costs

### 5. Add Rate Limiting
Prevent users from spamming requests

---

## 🔧 Change Gemini Model

### Quick Change:
Edit `src/config/gemini.ts`:

```typescript
export const GEMINI_CONFIG = {
  // Change these to switch models
  ANALYSIS_MODEL: 'gemini-1.5-flash',  // or 'gemini-1.5-pro'
  GST_SEARCH_MODEL: 'gemini-1.5-flash',
  CHAT_MODEL: 'gemini-1.5-flash',
};
```

### Available Models:
- `gemini-1.5-flash` - Fast, generous limits (Recommended)
- `gemini-1.5-pro` - Accurate, limited free tier
- `gemini-2.0-flash-exp` - Experimental, fastest

---

## 💰 Pricing (Paid Plans)

### Gemini 1.5 Flash
- **Input:** $0.075 per 1M tokens
- **Output:** $0.30 per 1M tokens
- Very affordable for most apps

### Gemini 1.5 Pro
- **Input:** $1.25 per 1M tokens
- **Output:** $5.00 per 1M tokens
- Use only when needed

### Typical Costs for This App:
- **Per Analysis:** ~$0.001 - $0.005 (Flash)
- **Per Chat Message:** ~$0.0001 - $0.001 (Flash)
- **100 analyses/day:** ~$0.10 - $0.50/day

---

## 🔐 API Key Security

### Best Practices:
1. ✅ Never commit API keys to GitHub
2. ✅ Use environment variables
3. ✅ Rotate keys regularly
4. ✅ Monitor usage for anomalies
5. ✅ Set up billing alerts

### Restrict API Key:
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. APIs & Services → Credentials
3. Edit your API key
4. Add restrictions:
   - HTTP referrers: `https://finsight-ex54.onrender.com/*`
   - API restrictions: Only Generative Language API

---

## 🆘 Troubleshooting

### Error: "API key not valid"
- Check if key is correct in Render environment variables
- Verify key is enabled in Google AI Studio
- Make sure key hasn't been deleted

### Error: "Model not found"
- Check model name spelling
- Some models may not be available in your region
- Try switching to `gemini-1.5-flash`

### Error: "Safety settings blocked"
- Content may have triggered safety filters
- Review and modify your prompts
- Adjust safety settings in code if needed

---

## 📈 Scaling Your App

### For Production:
1. **Enable Billing** in Google Cloud
2. **Set up monitoring** for API usage
3. **Implement caching** to reduce requests
4. **Add rate limiting** per user
5. **Consider CDN** for static assets

### Cost Optimization:
- Use Flash model for 90% of requests
- Cache common queries
- Implement request queuing
- Set up usage alerts

---

## 📞 Get Help

- **Google AI Studio:** https://aistudio.google.com/
- **Documentation:** https://ai.google.dev/gemini-api/docs
- **Pricing:** https://ai.google.dev/pricing
- **Support:** https://support.google.com/

---

## ✅ Quick Checklist

When you see quota errors:

- [ ] Check current usage at https://ai.dev/rate-limit
- [ ] Wait for quota reset (midnight PT for daily)
- [ ] Consider getting new API key
- [ ] Switch to Flash model if using Pro
- [ ] Enable billing for higher limits
- [ ] Implement caching in your app
- [ ] Add rate limiting per user

---

## 🎯 Recommended Setup

For this FinSight app:

1. **Development:** Use free tier with Flash model
2. **Production:** Enable billing, use Flash model
3. **Monitor:** Set up usage alerts
4. **Cache:** Save results in Firestore (already done)
5. **Limit:** Max 10 analyses per user per day

This keeps costs low while providing good user experience!
