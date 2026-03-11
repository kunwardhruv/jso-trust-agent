# JSO Trust Agent — 100% FREE Stack
## AariyaTech Corp · Phase 2 Technical Assignment

---

## 💸 Cost = ₹0/month — Saare Free Tools

| Tool | Free Limit | Kya kaam karta hai |
|------|-----------|---------------------|
| **Gemini 1.5 Flash** | 1M tokens/day | AI brain — NLP analysis |
| **Supabase** | 500MB forever | Database + Realtime |
| **Vercel** | Hobby tier | Hosting + Serverless |
| **Next.js** | Open source | Backend + Frontend |
| **Google Cloud** | 2M calls/month | Scheduled batch jobs |

---

## 🚀 5-Minute Deploy on Vercel

### Step 1: Free API Key lo (Gemini)
1. Jao: https://aistudio.google.com/app/apikey
2. "Create API Key" click karo
3. Key copy karo — ye FREE hai, koi billing nahi

### Step 2: GitHub pe push karo
```bash
git init
git add .
git commit -m "JSO Trust Agent"
git remote add origin https://github.com/YOUR_USERNAME/jso-trust-agent.git
git push -u origin main
```

### Step 3: Vercel pe deploy karo
1. vercel.com pe jao → New Project
2. GitHub repo import karo
3. **Environment Variables** mein add karo:
   ```
   GEMINI_API_KEY = tumhara_key_yahan
   ```
4. Deploy karo ✓

### Step 4: Local mein run karo
```bash
npm install
cp .env.example .env.local
# .env.local mein GEMINI_API_KEY add karo
npm run dev
```
http://localhost:3000 open karo

---

## 📁 File Structure
```
jso-trust-agent/
├── app/
│   ├── page.js              # Main UI
│   ├── layout.js
│   ├── globals.css
│   └── api/agent/route.js   # Gemini AI Agent Pipeline
└── package.json
```

---

## ✅ Assignment Requirements Covered

- [x] AI Agent designed and proposed
- [x] Problem it solves (Agency trust gap in JSO)
- [x] Technical architecture (8-step pipeline)
- [x] Integration with JSO stack (NextJS, Supabase, Vercel, Google Cloud)
- [x] APIs proposed (6 REST endpoints)
- [x] Event triggers (REVIEW_SUBMITTED, COMPLAINT_FILED, NIGHTLY_BATCH etc.)
- [x] Data flow (Event → Agent → Gemini → Supabase → 4 Dashboards)
- [x] MCP security (Gemini sees only sanitized data)
- [x] APA security (JWT role-based tokens)
- [x] 4 Dashboard updates (User, HR, Super Admin, Licensing)
- [x] Working prototype on Vercel (BONUS POINTS)

*AariyaTech Corp Private Limited — Agentic JSO Phase 2*
